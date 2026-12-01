app.service("IdiomaServicio", function ($http) {
    const URL = 'http://localhost:8080/api/idiomas/';

    this.listar = () => {
        return $http.get(URL).then(respuesta => respuesta.data);
    };

});