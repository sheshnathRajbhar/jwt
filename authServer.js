require('dotenv').config()
const express = require('express')
const jwt = require('jsonwebtoken')



const app = express()
app.use(express.json())
const user = {
    name:"kyal"
}

let token = []

function generateAccessToken(user){
   const accessToken =  jwt.sign(user, process.env.ACCESS_TOKEN_SECRET,{expiresIn:'1m'}) 
   return accessToken
}

function generateRefreshToken(user){
   const refreshToken =  jwt.sign(user, process.env.REFRESH_TOKEN_SECRET,{expiresIn:'2m'}) 
   return refreshToken
}

app.post('/login',(req, res)=>{
    const name = req.body.name
    const accessToken =  generateAccessToken(user)
    const refreshToken = generateRefreshToken(user)
    token.push(refreshToken)
    res.json({ accessToken:accessToken, refreshToken:refreshToken})
})


app.post("/token", (req, res) => {
  const refreshToken = req.body.token;

  if (!refreshToken) return res.sendStatus(401);
  if (!token.includes(refreshToken)) return res.sendStatus(403);

  jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, user) => {
    if (err) {
        console.log(err)
        return res.sendStatus(403);
    }

    
    const accessToken = generateAccessToken({ name: user.name });

    res.json({ accessToken });
  });
});


app.delete('/logout',(req, res)=>{
  token = []
  res.sendStatus(204)
})


app.listen(4000)