// a. import express
import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// b. create the express app
const app = express()

// c. set the 'public' folder as a static folder
app.use(express.static(path.join(__dirname, 'public')))

// d. get the '/' route and load 'index.html' from the public folder
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

// e. have the app listen on port 5000
const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Listening on port: ${PORT}`))


