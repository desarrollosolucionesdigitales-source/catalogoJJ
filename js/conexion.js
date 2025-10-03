let mysql = require("mysql")

let conexion = mysql.createConnection({
    host: "https://auth-db1925.hstgr.io/index.php?route=/sql&pos=0&db=u329728401_catalogo&table=catalogoVentas",
    database: "u329728401_catalogo",
    user: "u329728401_tiendasJJ",
    password: "Jj24261407@"
});

conexion.connect(function(err){
    if(err){
        throw err;
    }else{
        console.log("conexion Exitosa")
    }
});

conexion.end()