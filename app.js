const express = require('express');

const app = express();

app.set('view engine', 'ejs');

app.listen(3001, ()=>{
    console.log('Rodando na porta 3001');
})

app.get('/', (req, res)=>{
    res.render('index', {titulo: 'Home'});
})
app.get('/sobre', (req, res)=>{
    res.render('sobre', {titulo: 'Sobre nós'});
})
app.get('/contato', (req, res)=>{
    res.render('contato', {titulo: 'Contato'});
})
app.use((req, res)=>{
    res.status(404).render('404', {titulo: 'Erro'});
})