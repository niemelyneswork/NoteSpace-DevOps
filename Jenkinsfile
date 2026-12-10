pipeline {
    agent any

    environment {
        IMAGE_NAME = 'notes-management-system'
        IMAGE_TAG = 'latest'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Run tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker image') {
            steps {
                sh 'docker build -t ${IMAGE_NAME}:${IMAGE_TAG} .'
            }
        }

        stage('Deploy to Minikube') {
            steps {
                sh 'minikube image load ${IMAGE_NAME}:${IMAGE_TAG}'
                sh 'kubectl apply -f k8s/'
                sh 'kubectl rollout status deployment/notes-app --timeout=120s'
            }
        }
    }

    post {
        always {
            echo 'Notes Management System pipeline finished.'
        }
    }
}
