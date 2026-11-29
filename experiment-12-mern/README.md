# Experiment 12: Full-Stack MERN Cloud Deployment

## Local Setup
1. Copy `.env.example` to `.env` and add your MongoDB Atlas `MONGO_URI`.
2. Run `npm run install-all`
3. Run `npm run build && npm start`

## Cloud Deployment (Heroku / AWS Elastic Beanstalk)
1. Push this repository to GitHub.
2. Set `MONGO_URI` in Heroku Config Vars or AWS Elastic Beanstalk Environment Properties.
3. Deploy the `main` branch.
