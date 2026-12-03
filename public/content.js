document.getElementById("app").innerHTML = '<div class="alert alert-success m-5">It works !!!</div><div id="date" class="badge rounded-pill bg-danger"></div>'

moment.locale('fr')

setInterval(() => {
    document.getElementById('date').innerHTML = moment().format('dddd Do MMMM YYYY, HH:mm:ss')
})
