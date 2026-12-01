const express = require('express')
const mysql = require('mysql')
const cors = require('cors')
const bcrypt = require('bcrypt')
const mysql_conn = require('./server')

const app = express()
app.use(express.json())
app.use(cors())

app.post('/signup', async (req, res) =>
{
    const {name, password, phone, email} = req.body
    // console.log(name, password, phone, email)
    const mail_math_sql = "SELECT * FROM register WHERE Email = ?";
    const mail_match = mysql_conn.query(mail_math_sql, [email], async (err, content) =>
    {
        if(err)
        {
            console.log('error while validating the email:', err.message)
            return res.status(500).json({msg:"Error while validating the email"})
        }
        if(content.length > 0)
        {
            console.log('This email Already Exist')
            return res.status(400).json({msg:"This email Already Exist"})
        }
        else
        {
            const cryt_pass = await bcrypt.hash(password, 10)
            const sql_query = "INSERT INTO register(Name, Email, Password, Phone_Number) VALUES (?,?,?,?)"

            mysql_conn.query(sql_query, [name, email, cryt_pass, phone], (err, content) =>
            {
                if(err)
                {
                    console.log("error while storing the data:", err.message)
                    res.status(500).json({msg:'Error While Registring The user'})
                }
                else
                {
                    console.log("data stored successfully")
                    res.status(200).json({msg:'User Registered Successfully', Email:email})
                }
            })
        }
    })
})

app.post('/login', async (req, res) =>
{
    const {email, password} = req.body
    const get_data_query = "SELECT * FROM register WHERE Email = ?"
    mysql_conn.query(get_data_query, [email], async (err, content) =>
    {
        if(err)
        {
            console.log('Error while connecting the server:', err.message)
            return res.status(500).json({msg:'Error while connecting the server:'+ err.message})
        }
        else
        {
            if(content.length > 0 )
            {
                const matchPass = await bcrypt.compare(password, content[0].Password)
                if(matchPass)
                {
                    console.log('User Login Successfull'+content[0].Email)
                    return res.status(200).json({msg:'User Login Sucessfull: ', Email: content[0].Email})
                }
                else
                {
                    console.log('Incorrect Password')
                    return res.status(401).json({msg:'Incorrect Password'})
                }
            }
            else
            {
                console.log('This user not exsist')
                return res.status(400).json({msg:'This user not exsist please check your Email'})
            }
        }
    })
    
})

app.post('/contact', (req, res) =>
{
    const {Name, Email, phone, subject, message} = req.body
    // console.log(Name, Email, phone, subject, message)
    const contact_query = "INSERT INTO contact(Name, Email, phone, subject, message) VALUES (?,?,?,?,?)"
    mysql_conn.query(contact_query, [Name, Email, phone, subject, message], (err, content) =>
    {
        if(err)
        {
            console.log('server error while storing the contact data')
            return res.status(500).json({msg:'server error while storing the contact data'})
        }
        else
        {
            console.log('Contact Information saved Successfull')
            return res.status(200).json({msg:'Contact Information saved Successfull'})
        }
    })
})

const port = 3000

app.listen(port, () =>
{
    console.log("server is running on Port:" + port)
})