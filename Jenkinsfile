pipeline {
    agent any
    environment {
        PATH = "C:\\Users\\USER\\AppData\\Local\\Programs\\DockerDesktop\\resources\\bin;${env.PATH}"
    }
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
