import express from "express"

const app = express()

app.use(express.json())

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Get route"
  })
})

app.post("/", (req, res) => {
  const data = req.body;
  console.log(data);

  res.status(200).json({
    data
  })
})

app.listen(3000)
