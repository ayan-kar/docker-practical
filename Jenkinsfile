pipeline {
    agent any
    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        stage('Validate Compose file') {
            steps {
                bat 'docker compose config'
            }
        }
        stage('Build image') {
            steps {
                bat 'docker compose build'
            }
        }
    }
}
