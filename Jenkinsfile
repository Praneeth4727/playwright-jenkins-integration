pipeline {
    agent any

    parameters {
        string(
            name: 'TEST_FILE',
            defaultValue: 'login.spec.ts',
            description: 'Enter the test file name'
        )
    }

    stages {

        stage('checkout') {
            steps {
                checkout scm
            }
        }

        stage('check versions') {
            steps {
                bat 'node -v'
                bat 'npm -v'
            }
        }

        stage('install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Browser') {
            steps {
                bat 'npx playwright install chromium'
            }
        }

        stage('execute tests') {
            steps {
                bat 'npx playwright test "tests/%TEST_FILE%"'
            }
        }
    }

    post {
        always {
            echo 'Playwright execution completed'
        }
    }
}