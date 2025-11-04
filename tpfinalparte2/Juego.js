class Juego{
  constructor(){
     this.Personaje = new personaje();
     this.CantObstaculos =50 ;
     this.ObstaculoQuietos = [];
     this.ObstaculoMoviendose = [];
    
  }
  iniciar (){
    for(let i=0; i<this.CantObstaculos; i++){
    this.ObstaculoQuietos[i] = new obstaculoQuieto();
    }
     for(let i=0; i<this.CantObstaculos; i++){
    this.ObstaculoMoviendose[i] = new obstaculoMoviendose();
  }
  }
  
  reiniciar (){
  }
  
  dibujar (){
    this.Personaje.dibujar();
    this.dibujarObstaculoQuietos();
    this.dibujarObstaculoMoviendose();
  }
  
  dibujarObstaculoQuietos(){
     for(let i=0; i<this.CantObstaculos; i++){
    this.ObstaculoQuietos[i].dibujar();
     }
  }
  
  dibujarObstaculoMoviendose(){
      for(let i=0; i<this.CantObstaculos; i++){
      this.ObstaculoMoviendose[i].dibujar();
  }
  }  
}
