require('dotenv').config()
const express = require('express')
const jwt = require('jsonwebtoken')

const posts = [
    {
        name:"kyal",
        post:"Post 1 kyal"
    },
    {
        name:"devgray",
        post:"Post 2 davegray"
    },
]

function authUser(req, res,next){
    const authHeader = req.headers['authorization'] || req.headers['Authorization']
    const token = authHeader && authHeader.split(" ")[1]
    if(!token) return res.sendStatus(401)
    
    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user)=>{
        if(err) {
            console.log(err)
            return res.sendStatus(403)
        }
        req.user = user
        next()
    })
}

const app = express()
app.use(express.json())
app.get('/posts',authUser,(req, res)=>{
    res.json(posts)
})

app.listen(process.env.PORT)



