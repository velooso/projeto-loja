const express = require('express')
const hbs = require('hbs')
const { engine } = require('express-handlebars')
const pool = require('./database/db')

const app = express()
const port = 3030


hbs.registerPartials(__dirname, 'partials')

app.engine('hbs', engine({
  extname: 'hbs'
}))
app.set('view engine', 'hbs')
app.set('views', './views')

app.use(express.static('public'))
app.use(express.urlencoded({
  extended:true
}))
app.use(express.json())

app.get('/cadastro', (req, res) => {
  res.render('savesale')
})

app.get('/', (req, res) => {
   const qry = 'SELECT * FROM sales'
    pool.query(qry, function(err, data) {
    if(err) {
      console.log('Nenhum dado recuperado', err)
    }

    const sales = data
    res.render('home', { sales })
  })
})

app.post('/cadastraritem/save', (req, res) => {
  const item = req.body.item
  const value = parseFloat(req.body.value)
  const local = req.body.local
  const qry = 'INSERT INTO sales( item, value, local) VALUES(?,?,?)'

  pool.query(qry, [item, value, local], function(err, data) {
    if(err) {
      console.log('erro ao cadastrar', err)
      return
    }
    res.redirect('/')
  })
})

app.listen(port, () => {
  console.log('Conectado a  porta:', port)
})