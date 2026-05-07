game.splash("Lets calculate the area of a trapozoid!!")
Base_A = game.ask_for_number("What is base A length?")
Base_B = game.ask_for_number("What is Base B Length")
_1Combine = Base_A + Base_B
_2combine = _1Combine / 2
H1 = game.ask_for_number("What is the Height of the trapazoid?")
_3combine = _2combine * H1
game.splash("Trapazoids area is " + ("" + str(_3combine)) + " Units²")