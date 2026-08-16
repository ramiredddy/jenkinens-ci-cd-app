pipeline {
    agent any

    environment {
        IMAGE_BACKEND = "fullstack-backend:${BUILD_NUMBER}"
        IMAGE_FRONTEND = "fullstack-frontend:${BUILD_NUMBER}"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Backend Test') {
            steps {
                sh 'cd backend && npm install && npm test'
            }
        }

        stage('Frontend Build Test') {
            steps {
                sh 'cd frontend && npm install && npm run build'
            }
        }

        stage('Build Docker Images') {
            steps {
                sh 'docker build -t $IMAGE_BACKEND ./backend'
                sh 'docker build -t $IMAGE_FRONTEND ./frontend'
            }
        }

        stage('Deploy') {
            steps {
                sh 'docker compose down || true'
                sh 'docker compose up -d --build'
            }
        }

        stage('Smoke Test') {
            steps {
                sh 'sleep 10'
                sh 'curl --fail http://localhost:5000/api/health'
                sh 'curl --fail http://localhost:8080'
            }
        }
    }

    post {
        success {
            echo 'CI/CD pipeline completed successfully.'
        }
        failure {
            echo 'Pipeline failed. Check the stage logs.'
        }
        always {
            sh 'docker image prune -f || true'
        }
    }
}