const express = require('express')
const mysql = require('mysql')

const app = express()

const conn = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:'bite_dash'
})
const mysql_conn = conn.connect((err) => 
{
    if(err)
    {
        console.log('database connection failed')
    }
    else
    {
        console.log('database connected successfully')
    }
})

module.exports = conn