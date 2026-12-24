import app from "./config/express"

const PORT = 3000;

app.listen(process.env.PORT && PORT, ()=> {
    console.log(`servido rodando na porta ${process.env.PORT && 3000}`)
})