function triangle(){
    let numOne = Number(inputOne.value)
    let numTwo = Number(inputTwo.value)
    const triangle = numOne * numTwo * 0.5

    triangleAnswer.innerHTML = "Triangle = " + triangle

    if (numOne == '' || numTwo == ''){
      alert('input cannot be empty')
    }
    else{
      alert('you can proceed')
    }
}
function squareBtn(){
    let numOne = Number(squareLength.value)
    let numTwo = Number(squareBreath.value)
   const square = numOne * numTwo

    squareAnswer.innerHTML = 'Square =' + square
    if(numOne == '' || numTwo == ''){
      alert('input cannot be empty')
    }
    else{
      alert('you can proceed')
    }
}
function circleBtn(){
    let numOne = Number(circleRadius.value)
    let numTwo = Number(circleLength.value)
  const circle = numOne * numTwo;

    circleAnswer.innerHTML = 'Circle =' + circle
    if(numOne == '' || numTwo == ''){
      alert('input cannot be empty')
    }
    else{
      alert('you can proceed')
    }
}
function quadrilateralBtn(){
    const numOne = Number(quadDiagonal.value)
    const numTwo = Number(quadHeightOne.value)
    const numThree = Number(quadHeightTwo.value)
  let quadrilateral = numThree * (numOne * numTwo) * 0.5;

    quadAnswer.innerHTML = 'Quadrilateral =' + quadrilateral
    if( numOne == '' || numTwo == '' || numThree == ''){
      alert('input cannot empty')
    }
    else{
      alert('you can proceed')
    }
}
function trapeziumBtn(){
    let numOne = Number(trapeziumLengthOne.value)
    let numTwo = Number(trapeziumLengthTwo.value)
    let numThree = Number(trapeziumHeight.value)
  const trapezium =  numOne * numTwo * numThree * 0.5;

    trapeziumAnswer.innerHTML = 'Trapezium =' + trapezium
    if( numOne == '' || numTwo == '' || numThree == ''){
      alert('input cannot empty')
    }
    else{
      alert('you can proceed')
    }
}
function parallelogramBtn(){
    let numOne = Number(paralleBase.value)
    let numTwo = Number(paralleHeight.value)
  const parallelogram =  numOne * numTwo

    parallelogramAnswer.innerHTML = 'Parallelogram =' + parallelogram
     if(numOne == '' || numTwo == ''){
      alert('input cannot be empty')
    }
    else{
      alert('you can proceed')
    }
}
function rhombusBtn (){
    const numOne = Number(rhombusFirstDia.value)
    const numTwo = Number(rhombusSecondgDia.value)
  let rhombus  =  numOne * numTwo

    rhombusAnswer.innerHTML = 'Rhombus = ' + rhombus 
     if(numOne == '' || numTwo == ''){
      alert('input cannot be empty')
    }
    else{
      alert('you can proceed')
    }
}
function BIM  (){
    let numOne = Number(input1.value)
    let numTwo = Number(input2.value)
    const BIM   =  numOne * numTwo

    bmiAnswer.innerHTML = 'BIM = ' + BIM 
     if(numOne == '' || numTwo == ''){
      alert('input cannot be empty')
    }
    else{
      alert('you can proceed')
    }
}
