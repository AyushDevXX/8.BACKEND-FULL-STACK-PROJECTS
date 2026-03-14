naam = "ayush"

function func(){
    console.log(this.naam)
}

const fx = () =>{
    console.log(this.naam)
}

func()
fx()

