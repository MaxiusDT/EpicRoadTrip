# T-WEB-800: Travel Booking Platform

A comprehensive full-stack web application for managing travel bookings and events. This project implements a microservices architecture with a NestJS backend and an Angular frontend.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [Available Services](#available-services)
- [API Documentation](#api-documentation)
- [Testing & TDD](#testing--tdd)
- [Troubleshooting](#troubleshooting)
- [Git Management](#git-management)

## 🎯 Project Overview

T-WEB-800 is a distributed travel booking platform built with modern technologies:

- **Frontend**: Angular 17 with Angular Material and Leaflet maps
- **Backend**: NestJS microservices (Gateway, Authentication, Booking, Events)
- **Databases**: PostgreSQL instances per microservice
- **Containerization**: Docker and Docker Compose for orchestration
- **Monitoring**: Prometheus for metrics collection

### Key Features

- **User Authentication**: Secure JWT-based authentication with Google OAuth integration
- **Travel Booking**: Complete booking management system with search and filters
- **Event Management**: Dedicated event microservice for managing travel events
- **API Gateway**: Centralized request routing and load balancing
- **Real-time Maps**: Integrated Leaflet maps for location-based features
- **PDF Export**: JsPDF integration for generating travel documents

## 🏗️ Architecture

### Microservices

1. **Gateway** (Port 8080)
   - API Gateway that routes requests to appropriate microservices
   - Centralized entry point for all client requests

2. **Auth** (Port 8081)
   - User authentication and JWT token management
   - Registration, login, and logout functionality
   - Google OAuth integration support

3. **Booking** (Port 8082)
   - Manage travel bookings and reservations
   - Search functionality with multiple filters
   - Trip management and travel type handling

4. **Event** (Port 8083)
   - Event creation and management
   - Event scheduling and coordination

5. **Frontend** (Port 4200)
   - Angular single-page application
   - User interface for booking and event management

## 📦 Prerequisites

- **Node.js**: v18.x or higher
- **npm**: v9.x or higher
- **Docker**: v20.x or higher
- **Docker Compose**: v1.29.x or higher
- **Git**: Latest stable version

### Operating System Notes

- **Linux/macOS**: Fully supported with bash scripts
- **Windows**: Use PowerShell or WSL2 for best compatibility with bash scripts

## 🚀 Installation

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd T-WEB-800
```

### Step 2: Install Frontend Dependencies

```bash
cd frontend
npm install
cd ..
```

### Step 3: Install Backend Dependencies

```bash
cd backend
npm run install:all
```

This command installs dependencies for all microservices:
- Auth service
- Booking service
- Event service
- Gateway service

Alternatively, install each service manually:

```bash
cd backend/auth && npm install && cd ..
cd backend/booking && npm install && cd ..
cd backend/event && npm install && cd ..
cd backend/gateway && npm install && cd ..
```

## ▶️ Running the Application

### Quick Start (Recommended)

From the `backend` directory:

```bash
bash start.sh
```

This script automatically:
1. Starts Docker containers for databases
2. Initializes all microservices
3. Applies database migrations
4. Seeds initial data if required

### Starting Services Individually

#### Frontend

```bash
cd frontend
npm run start
```

The application will be available at `http://localhost:4200`

#### Backend Services

From the `backend` directory, start each service in separate terminals:

```bash
# Gateway
cd gateway && npm run start:dev

# Auth Service
cd auth && npm run start:dev

# Booking Service
cd booking && npm run start:dev

# Event Service
cd event && npm run start:dev
```

### Starting All Backend Services at Once

```bash
cd backend
npm run start:all
```

## 📁 Project Structure

```
T-WEB-800/
├── backend/                    # Backend microservices
│   ├── gateway/               # API Gateway
│   ├── auth/                  # Authentication service
│   ├── booking/               # Booking service
│   ├── event/                 # Event service
│   ├── prometheus/            # Prometheus configuration
│   ├── docker-compose.yml     # Docker services configuration
│   ├── docker-compose.test.yml # Test environment configuration
│   ├── start.sh               # Startup script
│   └── package.json           # Root backend configuration
│
├── frontend/                   # Angular application
│   ├── src/
│   │   ├── app/              # Application components
│   │   ├── assets/           # Static assets
│   │   ├── environments/     # Environment configurations
│   │   └── styles.css        # Global styles
│   ├── angular.json          # Angular configuration
│   └── package.json          # Frontend dependencies
│
├── documentation/             # Project documentation
│   ├── Specification.md      # System specification
│   ├── FunctionalTests.md    # Testing documentation
│   ├── Postman/              # API collection for testing
│   └── Test-db/              # Test database resources
│
├── tests/                     # Integration and E2E tests
└── README.md                  # This file
```

### Microservice Structure

Each microservice (auth, booking, event, gateway) follows this pattern:

```
service/
├── src/
│   ├── main.ts               # Application entry point
│   ├── app.module.ts         # Root module
│   ├── database.config.ts    # Database configuration
│   └── [feature-modules]/    # Feature-specific modules
│
├── test/                     # E2E tests
├── documentation/            # Auto-generated API documentation
├── package.json             # Service dependencies
├── tsconfig.json            # TypeScript configuration
└── nest-cli.json            # NestJS configuration
```

## 🌐 Available Services

### Documentation Access

Once the application is running, access the documentation at:

| Service | URL |
|---------|-----|
| **Gateway** | http://127.0.0.1:8080/ |
| **Auth Service** | http://127.0.0.1:8081/ |
| **Event Service** | http://127.0.0.1:8082/ |
| **Booking Service** | http://127.0.0.1:8083/ |
| **Frontend** | http://127.0.0.1:4200/ |

### API Swagger Documentation

```
http://127.0.0.1:3000/api
```

## 🧪 Testing & TDD

This project follows **Test-Driven Development (TDD)** principles. Testing is a critical part of the development workflow, not an afterthought.

### TDD Methodology

We practice strict TDD across all microservices:

1. **Write Tests First**: Before implementing any feature, write the failing test
2. **Implement Code**: Write the minimum code to make the test pass
3. **Refactor**: Improve code quality while maintaining test success
4. **Continuous Testing**: Run tests frequently during development

### Test Structure

Tests are organized by type and located within each service:

```
service/
├── src/                          # Source code
│   ├── modules/
│   │   └── feature/
│   │       ├── feature.service.ts
│   │       ├── feature.controller.ts
│   │       └── feature.module.ts
│   └── ...
├── test/
│   ├── app.e2e-spec.ts          # End-to-End tests
│   └── jest-e2e.json            # E2E configuration
└── src/**/*.spec.ts             # Unit tests (same folder as source)
```

### Unit Testing

#### Running Unit Tests

Run tests for a specific service:

```bash
cd backend/auth
npm test
```

Run tests for a specific file or pattern:

```bash
cd backend/auth
npm test -- auth.controller.spec.ts
npm test -- src/auth/*.spec.ts
```

Run tests in watch mode (re-run on file changes):

```bash
cd backend/auth
npm run test:watch
```

#### Unit Test Coverage

Check test coverage for comprehensive coverage reports:

```bash
cd backend/auth
npm run test:cov
```

This generates a coverage report showing:
- Line coverage
- Branch coverage
- Function coverage
- Statement coverage

**Target Coverage**: Aim for at least 80% coverage across all services.

#### Writing Unit Tests

Example unit test structure using Jest:

```typescript
import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';

describe('AuthService', () => {
  let service: AuthService;
  let usersService: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: UsersService,
          useValue: {
            findByEmail: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    usersService = module.get<UsersService>(UsersService);
  });

  describe('login', () => {
    it('should return a valid JWT token for correct credentials', async () => {
      const testUser = { email: 'test@example.com', password: 'hashed_password' };
      jest.spyOn(usersService, 'findByEmail').mockResolvedValue(testUser);

      const result = await service.login(testUser.email, 'password');

      expect(result).toHaveProperty('access_token');
      expect(usersService.findByEmail).toHaveBeenCalledWith(testUser.email);
    });

    it('should throw an error for invalid credentials', async () => {
      jest.spyOn(usersService, 'findByEmail').mockResolvedValue(null);

      await expect(service.login('wrong@example.com', 'password')).rejects.toThrow();
    });
  });
});
```

### End-to-End (E2E) Testing

#### Running E2E Tests

Run E2E tests for a specific service:

```bash
cd backend/auth
npm run test:e2e
```

#### E2E Test Structure

E2E tests verify complete workflows:

```typescript
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AuthModule } from './../src/auth.module';

describe('Auth (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AuthModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('POST /auth/register', () => {
    it('should register a new user', () => {
      return request(app.getHttpServer())
        .post('/auth/register')
        .send({
          email: 'newuser@example.com',
          password: 'SecurePass123!',
          name: 'New User',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('id');
          expect(res.body.email).toBe('newuser@example.com');
        });
    });

    it('should reject duplicate email registration', () => {
      return request(app.getHttpServer())
        .post('/auth/register')
        .send({
          email: 'existing@example.com',
          password: 'SecurePass123!',
        })
        .expect(400);
    });
  });
});
```

### Running All Tests Across Services

#### Run All Tests in Backend

```bash
cd backend

# Auth service
cd auth && npm test && cd ..

# Booking service
cd booking && npm test && cd ..

# Event service
cd event && npm test && cd ..

# Gateway service
cd gateway && npm test && cd ..
```

Or create a combined test script in the root `backend/package.json`:

```bash
npm run test:all
```

### Test-Driven Development Best Practices

#### 1. **Red-Green-Refactor Cycle**

- **Red**: Write a failing test that describes the desired behavior
- **Green**: Write minimal code to make the test pass
- **Refactor**: Improve code quality without changing behavior

#### 2. **Test First Mindset**

Before writing any feature:

```bash
# 1. Create a test file
touch src/feature/feature.service.spec.ts

# 2. Write the failing test (Red phase)
# 3. Run npm test to confirm it fails
# 4. Implement the feature (Green phase)
npm test
# 5. Refactor if needed (Refactor phase)
```

#### 3. **Meaningful Test Names**

Tests should clearly describe the behavior:

```typescript
// Bad
it('should work', () => {});

// Good
it('should return user with correct id when user exists in database', () => {});
it('should throw NotFoundException when user does not exist', () => {});
```

#### 4. **Arrange-Act-Assert Pattern**

Structure every test with three clear sections:

```typescript
it('should authenticate user with valid credentials', async () => {
  // Arrange: Setup test data and mocks
  const testEmail = 'user@example.com';
  const testPassword = 'password123';
  jest.spyOn(usersService, 'findByEmail').mockResolvedValue(testUser);

  // Act: Execute the function being tested
  const result = await authService.login(testEmail, testPassword);

  // Assert: Verify the results
  expect(result).toHaveProperty('access_token');
  expect(result.access_token).toBeTruthy();
});
```

#### 5. **Mock External Dependencies**

Always mock external services and databases:

```typescript
const mockUsersService = {
  findByEmail: jest.fn(),
  create: jest.fn(),
  findById: jest.fn(),
};

const module: TestingModule = await Test.createTestingModule({
  providers: [
    AuthService,
    {
      provide: UsersService,
      useValue: mockUsersService,
    },
  ],
}).compile();
```

### Continuous Integration & Testing

All tests must pass before code can be merged:

1. **Pre-commit**: Run tests locally
2. **CI Pipeline**: Automated tests on every push
3. **Code Review**: Verify test coverage in pull requests

### Test Coverage Standards

| Component | Minimum Coverage | Target Coverage |
|-----------|------------------|-----------------|
| Services | 80% | 90% |
| Controllers | 75% | 85% |
| Modules | 70% | 80% |
| Filters & Guards | 80% | 90% |

### Debugging Failing Tests

#### Run a Single Test File

```bash
npm test -- auth.service.spec.ts
```

#### Run Tests with Verbose Output

```bash
npm test -- --verbose
```

#### Debug Mode

```bash
node --inspect-brk -r tsconfig-paths/register -r ts-node/register node_modules/.bin/jest --runInBand
```

### Testing Tools & Frameworks

- **Jest**: Unit and E2E test framework
- **@nestjs/testing**: NestJS testing utilities
- **Supertest**: HTTP assertions for E2E tests
- **ts-jest**: TypeScript support for Jest

## 🔧 Troubleshooting

### Issue: Services Won't Start

**Symptom**: Ports already in use or services failing to start

**Solution (Windows)**:

```powershell
# Check which process is using the port
netstat -aon | findstr :3001

# Kill the process (replace 1234 with the PID from above)
taskkill /PID 1234 /F
```

**Solution (Linux/macOS)**:

```bash
# Kill processes on specific ports
npm run kill-ports
```

### Issue: Docker Containers Not Running

**Solution**:

```bash
cd backend
npm run clean-all
bash start.sh
```

This command:
- Kills all processes on required ports
- Stops all Docker containers
- Restarts the complete environment

### Issue: Database Connection Errors

**Solution**:

1. Verify Docker containers are running:
   ```bash
   docker ps
   ```

2. Check Docker logs:
   ```bash
   docker logs <container-name>
   ```

3. Restart containers:
   ```bash
   docker-compose down
   docker-compose up -d
   ```

### Issue: npm install Failures

**Solution**:

Clear npm cache and reinstall:

```bash
cd backend
npm run clean-all
npm run install:all
bash start.sh
```

## 📊 Git Management

### Excluding Documentation from Git Tracking

Documentation folders are auto-generated and should not be tracked in Git. To exclude them:

```bash
# From the backend root directory
npm run untrack-docs

# Or manually for each service
cd backend/auth
git rm --cached -r documentation
cd ../booking
git rm --cached -r documentation
cd ../event
git rm --cached -r documentation
cd ../gateway
git rm --cached -r documentation
```

Then update each `.gitignore`:

```
documentation/
node_modules/
dist/
```

### Git Workflow

```bash
# Create a feature branch
git checkout -b feature/your-feature-name

# Make changes and commit
git add .
git commit -m "Description of changes"

# Push to remote
git push origin feature/your-feature-name
```

## 📝 Development Guidelines

### TDD First Approach

**All new features must follow Test-Driven Development**:

1. Write failing tests before implementation
2. Implement the minimum code to pass tests
3. Refactor code for quality
4. Ensure all tests pass
5. Maintain or improve code coverage

### Code Style

- **TypeScript**: Enabled across all services with strict mode
- **Linting**: ESLint with Prettier for formatting
- **Testing**: Jest for unit and integration tests
- **Format Code**:

```bash
cd backend/auth
npm run format
```

### Running Linter

```bash
cd backend/auth
npm run lint
```

### Building for Production

**Frontend**:

```bash
cd frontend
npm run build
```

**Backend Services**:

```bash
cd backend
npm run build:all
```

## 🔐 Environment Configuration

Each microservice may require environment variables. Create a `.env` file in each service directory with:

```
NODE_ENV=development
DATABASE_URL=postgresql://user:password@localhost:5432/database_name
JWT_SECRET=your-secret-key
JWT_EXPIRATION=3600
```

## 📚 Additional Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [Angular Documentation](https://angular.io/docs)
- [Docker Documentation](https://docs.docker.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

## 📧 Support

For issues or questions:

1. Check the [Specification.md](documentation/Specification.md)
2. Review the [FunctionalTests.md](documentation/FunctionalTests.md)
3. Check service logs and Docker containers

---

**Last Updated**: February 2026