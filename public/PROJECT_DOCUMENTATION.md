# Auto PR Review System - AI-Powered Code Review Microservice

## 🎯 Project Overview

An intelligent, microservices-based automated code review system that leverages AI to analyze GitHub Pull Requests in real-time. The system provides comprehensive code analysis including style checks, bug detection, performance optimization suggestions, and best practice recommendations, significantly reducing manual code review time and improving code quality.

## 🏗️ Architecture

### Microservices Architecture
- **FastAPI Gateway Service**: Lightweight API gateway that handles incoming requests and routes them to the Django backend
- **Django Backend Service**: Core business logic service handling PR analysis orchestration
- **Celery Task Queue**: Asynchronous task processing for scalable PR analysis
- **Redis**: Message broker and result backend for distributed task management
- **SQLite Database**: Persistent storage for analysis results and task tracking

### System Flow
```
Client Request → FastAPI Gateway → Django REST API → Celery Task Queue → 
GitHub API (Fetch PR Files) → AI Analysis (Groq LLM) → Database Storage → 
Result Retrieval
```

## 🚀 Key Features

### 1. **Automated PR Analysis**
- Automatically fetches and analyzes all files in a GitHub Pull Request
- Processes multiple files concurrently for efficient analysis
- Supports both public and private repositories (with GitHub token authentication)

### 2. **AI-Powered Code Review**
- **Code Style & Formatting**: Identifies formatting inconsistencies and style violations
- **Bug Detection**: Flags potential errors and logical issues before code reaches production
- **Performance Analysis**: Suggests optimizations for improved code efficiency
- **Best Practices**: Enforces coding standards and industry best practices

### 3. **Asynchronous Task Processing**
- Non-blocking task execution using Celery
- Real-time task status tracking via unique task IDs
- Scalable architecture supporting multiple concurrent PR analyses

### 4. **Persistent Result Storage**
- Stores analysis results in database for historical tracking
- Enables retrieval of past analysis results by task ID
- Maintains audit trail with timestamps and metadata

### 5. **RESTful API Design**
- Clean, well-structured REST endpoints
- JSON-based request/response format
- Error handling and status code management

## 🛠️ Technology Stack

### Backend Frameworks
- **Django 5.1.5**: High-level Python web framework for rapid development
- **Django REST Framework**: Powerful toolkit for building Web APIs
- **FastAPI**: Modern, fast web framework for building APIs with automatic documentation

### Task Processing & Messaging
- **Celery 5.4.0**: Distributed task queue for asynchronous job processing
- **Redis 5.2.1**: In-memory data structure store used as message broker and result backend

### AI/ML Integration
- **Groq API**: High-performance LLM inference platform
- **Models Used**:
  - `deepseek-r1-distill-llama-70b`: Advanced reasoning model for complex code analysis
  - `llama-3.1-8b-instant`: Fast, efficient model for quick analysis

### External Integrations
- **GitHub API**: RESTful API for fetching PR files and repository contents
- **httpx**: Modern HTTP client library for async requests

### Database
- **SQLite**: Lightweight, serverless database for development and small-scale deployments

## 📡 API Endpoints

### FastAPI Gateway (Port: Default)
- `POST /start_task`: Initiates PR analysis task
  ```json
  {
    "repo_url": "https://github.com/owner/repo",
    "pr_number": 1,
    "github_token": "optional_token"
  }
  ```
- `GET /task_status/{task_id}/`: Retrieves task status and results

### Django REST API (Port: 8080)
- `POST /start_task/`: Creates and queues PR analysis task
- `GET /task_status_view/{task_id}/`: Returns task execution status
- `POST /api/store_pr_analysis/`: Stores analysis results in database
- `GET /api/get_pr_analysis/{task_id}/`: Retrieves stored analysis results

## 🔄 Workflow

1. **Task Initiation**: Client sends PR details (repo URL, PR number) to FastAPI gateway
2. **Task Queuing**: FastAPI forwards request to Django, which creates a Celery task
3. **PR File Fetching**: Task fetches all modified files from GitHub API
4. **File Content Retrieval**: Downloads and decodes file contents from GitHub
5. **AI Analysis**: Each file is analyzed by Groq LLM for issues and improvements
6. **Result Aggregation**: Analysis results are compiled and structured
7. **Database Storage**: Results are persisted with unique task ID
8. **Status Tracking**: Client can poll task status until completion
9. **Result Retrieval**: Final analysis results are returned to client

## 📊 Data Models

### PRAnalysisResult
- `task_id` (CharField, Unique): Unique identifier for each analysis task
- `repo_url` (URLField): GitHub repository URL
- `pr_number` (IntegerField): Pull request number
- `analysis_result` (JSONField): Structured AI analysis output
- `created_at` (DateTimeField): Timestamp of analysis creation

### Analysis Result Structure
```json
{
  "task_id": "uuid",
  "result": [
    {
      "file_name": "path/to/file.py",
      "analysis": {
        "issues": [
          {
            "type": "style|bugs|performance|best_practice",
            "line": 42,
            "description": "Issue description",
            "suggestion": "Recommended fix"
          }
        ]
      }
    }
  ]
}
```

## 🎨 Technical Highlights

### 1. **Microservices Design Pattern**
- Separation of concerns between gateway and business logic
- Independent scaling of services
- Service-to-service communication via HTTP

### 2. **Asynchronous Processing**
- Non-blocking task execution prevents API timeouts
- Handles long-running AI analysis operations efficiently
- Supports concurrent processing of multiple PRs

### 3. **Error Handling & Resilience**
- Comprehensive exception handling at each layer
- Graceful degradation when GitHub API fails
- Task status tracking for monitoring and debugging

### 4. **Security Considerations**
- Optional GitHub token support for private repositories
- Secure API key management (can be extended with environment variables)
- Input validation and sanitization

### 5. **Scalability Features**
- Redis-based distributed task queue
- Stateless API design enabling horizontal scaling
- Database indexing on task_id for fast lookups

## 📈 Performance Optimizations

- **Async Task Processing**: Prevents blocking on long-running AI operations
- **Concurrent File Analysis**: Processes multiple files in parallel
- **Result Caching**: Stores results in database to avoid re-analysis
- **Efficient API Calls**: Batched GitHub API requests where possible

## 🔮 Future Enhancements

### Planned Features (from features.py)
1. **Web Dashboard**: React-based UI for visualizing analysis results
2. **Auto-Fix Capability**: AI-generated code fixes and suggestions
3. **Notifications**: Slack/Email integration for analysis completion alerts
4. **Authentication**: JWT/OAuth for secure API access
5. **PDF Reports**: Downloadable analysis reports
6. **Performance Metrics**: Developer performance tracking and insights
7. **Auto-Approval**: Automated PR approval based on analysis results
8. **Team Customization**: Learning-based code style adaptation per team

## 🚦 Getting Started

### Prerequisites
- Python 3.10+
- Redis server
- GitHub account (optional token for private repos)
- Groq API key

### Installation Steps
1. Clone the repository
2. Create virtual environment: `python -m venv env`
3. Activate virtual environment: `source env/bin/activate`
4. Install dependencies: `pip install -r requirements.txt`
5. Start Redis server: `redis-server`
6. Run Django migrations: `python manage.py migrate`
7. Start Celery worker: `celery -A django_app worker -l info`
8. Start Django server: `python manage.py runserver 8080`
9. Start FastAPI server: `uvicorn fastapi_app.main:app --reload`

## 📝 Project Structure
```
Microservice/
├── django_app/              # Django backend service
│   ├── Home/                # Main application
│   │   ├── models.py        # Database models
│   │   ├── views.py         # API views
│   │   ├── task.py          # Celery tasks
│   │   ├── utils/           # Utility modules
│   │   │   ├── ai_agent.py  # Groq LLM integration
│   │   │   ├── github.py    # GitHub API client
│   │   │   └── features.py  # Feature roadmap
│   │   └── urls.py          # URL routing
│   └── django_app/          # Django configuration
│       ├── settings.py      # App settings
│       └── celery.py        # Celery configuration
├── fastapi_app/             # FastAPI gateway service
│   └── main.py              # Gateway endpoints
└── scripts.py               # Utility scripts
```

## 💡 Key Achievements

- ✅ Built a production-ready microservices architecture
- ✅ Integrated advanced AI/LLM for intelligent code analysis
- ✅ Implemented scalable async task processing
- ✅ Created comprehensive RESTful API with proper error handling
- ✅ Designed efficient database schema for result persistence
- ✅ Achieved separation of concerns with gateway pattern

## 🎓 Learning Outcomes

- **Microservices Architecture**: Understanding of service decomposition and inter-service communication
- **Async Programming**: Experience with Celery, Redis, and asynchronous task processing
- **AI Integration**: Practical implementation of LLM APIs for code analysis
- **API Design**: RESTful API development with Django REST Framework and FastAPI
- **GitHub API**: Integration with external APIs for repository data fetching
- **Database Design**: JSON field usage for flexible data storage

## 📄 License

This project is part of a portfolio demonstration.

---

**Note**: This system demonstrates enterprise-level software architecture patterns and can be extended for production use with additional features like authentication, monitoring, and enhanced error handling.

