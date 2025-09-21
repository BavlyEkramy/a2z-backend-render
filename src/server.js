const mongoose = require('mongoose')
const path = require('path')
const dotenv = require('dotenv')
dotenv.config({ path: path.join(__dirname, 'config', 'config.env') })
const app = require('./app')
const logger = require('./utils/logger')

const port = process.env.PORT || 3000
mongoose
  .connect(process.env.DATABASE_Atlas, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 30000
  })
  .then(() => {
    logger.info('DB connection successful')
    console.log('DB connection successful')
    app.listen(port, '0.0.0.0', () => {
      //  console.log(`App running in port ${port}`)
      logger.info(`App running in port ${port}`)
      console.log(`App running in port ${port}`)
    })
  })
