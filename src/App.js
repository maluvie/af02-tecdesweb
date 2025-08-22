import React, {Component} from "react";
import ("./App.css");

class App extends Component {

  constructor(props) {
    super(props);
    this.state = {
      label: "Número: ",
      numero: 0
    }
    this.adicionar = this.adicionar.bind(this);
    this.remover = this.remover.bind(this);
  }

  adicionar(){
    this.setState((prevState) => ({
      numero: prevState.numero+1
    }));
  }

  remover(){
    this.setState((prevState) => ({
      numero: prevState.numero-1
    }));
  }

  render() {
    return (
      <div>
        <h1>{this.state.numero}</h1>
        <section>
          <button className="botao__adicionar" onClick={this.adicionar}>Adicionar 1</button>
          <button className="botao__remover" onClick={this.remover}>Remover 1</button>
        </section>
      </div>
    )
  }
}

export default App;
