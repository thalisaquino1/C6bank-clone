import app from "./config/express"



app.listen(process.env.PORT || 3000, ()=> {
    console.log(`servido rodando na porta ${process.env.PORT || 3000}`)
})