# Project Conventions

## Code Style
- Use TypeScript strict mode
- Follow ESLint rules
- Use Prettier for formatting
- Use meaningful variable names

## Git Workflow
- Feature branches: `feature/your-task-name`
- Bug fixes: `fix/bug-description`
- Commit messages: `type(scope): description`
  - Types: feat, fix, docs, style, refactor, test, chore

## Testing
- Write unit tests for all services
- Write e2e tests for critical endpoints
- Maintain >80% test coverage


## API Design
- RESTful conventions
- Use proper HTTP status codes
- Version APIs: `/api/v1/`
- Document with Swagger/OpenAPI

## Folder Structure
src/
├── config/ # Configuration files
├── modules/ # Feature modules
├── common/ # Shared utilities
├── entities/ # Database entities
├── dto/ # Data Transfer Objects
└── main.ts # Application entry point