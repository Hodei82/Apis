const express = require('express');
const ROUTES = require("express/lib/application");
const router = express.Router();
const maquina=require("../Maquina.json");


router.get('/productos', f_todosProductos);
function f_todosProductos(req, res){
// código o llamada al controlador
    console.log("productos");

}

router.get('/pedidos', f_todosPedeidos);
function f_todosPedeidos(req, res){
    console.log("pedidos");

}
router.get('/pedidos', f_todosPedeidos);

router.post('/inventario',f_Inventario );
function f_Inventario(req, res){
    res.status(200).send({})
}

router.get('/pagos',f_Inventario);
function f_mPago(req, res){
    res.status(200).send({})
}

router.get('/monedas',f_Monedas);
function f_Monedas(req, res){

    res.status(200).send({"Monedas":maquina.pago.Efectivo.monedas_aceptadas});
}



module.exports = router;
