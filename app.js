const express = require('express')
const axios = require('axios')

const app = express()

app.get('/check', async (req, res) => {
    const {url} = req.query


    if (!url) {
        return res.json({erro: "Informe a URL"})
    }

    try{
        await axios.get(url)
        res.json({Status: "UP"})

    }catch{
        res.json({Status: "DOWN"})
    }

})

module.exports = app

