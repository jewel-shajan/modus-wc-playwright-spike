// This script will fix the generated custom-element.json file
// to provide more useful information for Storybook to generate
// auto-docs from.

const fs = require('fs');
const path = require('path');
const ts = require('typescript');

const filePath = path.resolve(
  path.dirname(require.main.filename),
  '../src/custom-elements.json'
);
const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

function getPublicMethods(source, className) {
  const file = ts.createSourceFile(
    'component.tsx',
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  );
  const methodImports = new Set();
  const stencilNamespaces = new Set();
  for (const statement of file.statements) {
    if (
      ts.isImportDeclaration(statement) &&
      statement.moduleSpecifier.text === '@stencil/core' &&
      statement.importClause?.namedBindings
    ) {
      const bindings = statement.importClause.namedBindings;
      if (ts.isNamespaceImport(bindings)) {
        stencilNamespaces.add(bindings.name.text);
      } else {
        for (const specifier of bindings.elements) {
          if ((specifier.propertyName ?? specifier.name).text === 'Method') {
            methodImports.add(specifier.name.text);
          }
        }
      }
    }
  }

  const component = file.statements.find(
    (statement) =>
      ts.isClassDeclaration(statement) && statement.name?.text === className
  );
  if (!component) {
    throw new Error(`Component class ${className} was not found`);
  }

  return new Set(
    component.members
      .filter(
        (member) =>
          ts.isMethodDeclaration(member) &&
          member.name &&
          ts.isIdentifier(member.name)
      )
      .filter((member) =>
        (ts.canHaveDecorators(member)
          ? (ts.getDecorators(member) ?? [])
          : []
        ).some((decorator) => {
          if (!ts.isCallExpression(decorator.expression)) return false;
          const expression = decorator.expression.expression;
          return (
            (ts.isIdentifier(expression) &&
              methodImports.has(expression.text)) ||
            (ts.isPropertyAccessExpression(expression) &&
              ts.isIdentifier(expression.expression) &&
              stencilNamespaces.has(expression.expression.text) &&
              expression.name.text === 'Method')
          );
        })
      )
      .map((member) => member.name.text)
  );
}

data.modules.sort((a, b) => a.path.localeCompare(b.path));

data.modules.forEach((module) => {
  module.declarations.forEach((declaration) => {
    if (declaration.tagName) {
      // Stencil exposes only @Method methods on the custom element.
      const source = fs.readFileSync(
        path.resolve(path.dirname(filePath), '..', module.path),
        'utf-8'
      );
      const publicMethods = getPublicMethods(source, declaration.name);
      declaration.members = declaration.members?.filter(
        (member) => member.kind !== 'method' || publicMethods.has(member.name)
      );
    }

    // Fixup events: Only treat EventEmitter-typed members as events
    const eventMembers =
      declaration.members?.filter((member) =>
        member.type?.text.includes('EventEmitter')
      ) || [];
    if (eventMembers.length > 0) {
      // Replace any existing events with the derived EventEmitter members
      declaration.events = [...eventMembers];
    }
    // Remove only EventEmitter members from members list (keep function props like (event: ...) => void)
    declaration.members = declaration.members?.filter(
      (member) => !member.type?.text.includes('EventEmitter')
    );

    // Remove private members
    declaration.members = declaration.members?.filter(
      (member) => member.privacy !== 'private'
    );

    // Rip data from properties to put on the attributes
    declaration.attributes?.forEach((attribute) => {
      const member = declaration.members?.find(
        (member) => member.name === attribute.fieldName
      );
      if (member) {
        attribute.description = member.description;
        // Remove properties
        declaration.members = declaration.members?.filter((m) => m !== member);
      }
    });

    declaration.attributes?.sort((a, b) => a.name.localeCompare(b.name));
    declaration.events?.sort((a, b) => a.name.localeCompare(b.name));
    declaration.members?.sort((a, b) => a.name.localeCompare(b.name));
  });
  module.declarations.sort((a, b) => a.name.localeCompare(b.name));
});

fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
global.console.log('custom-elements.json has been updated.');
