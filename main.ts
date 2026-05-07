game.splash("Lets calculate the area of a trapozoid!!")
let Base_A = game.askForNumber("What is base A length?")
let Base_B = game.askForNumber("What is Base B Length")
let _1Combine = Base_A + Base_B
let _2combine = _1Combine / 2
let H1 = game.askForNumber("What is the Height of the trapazoid?")
let _3combine = _2combine * H1
game.splash("Trapazoids area is " + ("" + _3combine) + " Units²")
