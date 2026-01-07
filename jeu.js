const params = new URLSearchParams(window.location.search);
const lignes = params.get('nmbr_lignes');
const colonnes = params.get('nmbr_colonnes');
const cellules_w = window.innerHeight / lignes
let run = null
let modification

window.onload = () => {
    for (let i = 1; i <= lignes; i++) {
        let newLigne = document.createElement("div")
        newLigne.setAttribute("id", i.toString())
        newLigne.setAttribute("class", "ligne")
        newLigne.style.width = cellules_w * colonnes + "px"
        newLigne.style.height = cellules_w + "px"
        for (let j = 1; j <= colonnes; j++) {
            let newColonne = document.createElement("div")
            newColonne.setAttribute("id", j.toString())
            newColonne.setAttribute("class", "colonne")
            newColonne.style.width = cellules_w + "px"
            newColonne.style.height = cellules_w + "px"
            newColonne.style.backgroundColor = "white"

            newColonne.addEventListener('click', marque_celulle)

            newLigne.appendChild(newColonne)
        }
        document.getElementById("plateau").appendChild(newLigne)
    }
}

function marque_celulle(event) {
    if (run == null) {
        let el = event.currentTarget
        let color = el.style.backgroundColor
        if (color == "white") {
            el.style.backgroundColor = "black"
        } else {
            el.style.backgroundColor = "white"
        }
    } 
}

function getVoisinsOccupés(x,y) {
    x = parseInt(x)
    y = parseInt(y)
    let ligne
    let cellule
    let nombreVoisinsOccupés = 0
    for (let i = -1; i < 2; i++) {
        for (let j = -1; j < 2; j++) {
            ligne = document.querySelector(`[id="${y+j}"].ligne`)
            if (ligne) {
                cellule = ligne.querySelector(`[id="${x+i}"].colonne`)
            }
            if ((i != 0 || j != 0) && cellule != null) {
                if (cellule.style.backgroundColor == "black") {
                    nombreVoisinsOccupés += 1
                }
            }
        }
    }
    return nombreVoisinsOccupés
}

function throw_game() {
    run = true
    modification = []
    document.querySelector("#écran_controle p").style.display = "none"
    document.querySelector("#go").style.display = "none"
    document.querySelector("#random").style.display = "none"
    document.querySelector("#reset").style.display = "none"
    document.querySelector("#stop").style.display = "block"
    game()
}

function stop_game() {
    run = false
    console.log("ok")
}

function game () {
    if (run == false) {
        run = null
        document.querySelector("#écran_controle p").style.display = "block"
        document.querySelector("#go").style.display = "block"
        document.querySelector("#random").style.display = "block"
        document.querySelector("#reset").style.display = "block"
        document.querySelector("#stop").style.display = "none"
        return
    } else {
        document.querySelectorAll(".ligne").forEach(function (ligne) {
            ligne.querySelectorAll(".colonne").forEach(function (colonne) {
                let nombre_voisins_noirs = getVoisinsOccupés(colonne.id, ligne.id)
                if (colonne.style.backgroundColor == "white" && nombre_voisins_noirs == 3) {
                    modification.push([colonne.id, ligne.id, "black"])
                } else if (colonne.style.backgroundColor == "black" && (nombre_voisins_noirs < 2 || nombre_voisins_noirs > 3))
                    modification.push([colonne.id, ligne.id, "white"])
            })
        })
        modification.forEach((el) => {
            document.querySelector(`[id="${el[1]}"].ligne`).querySelector(`[id="${el[0]}"].colonne`).style.backgroundColor = el[2]
        })
        if (modification == []) {
            run = false
        }
        modification = []
        setTimeout(game, 100)
    }
}

function reset() {
    document.querySelectorAll(".colonne").forEach(function (el) {
        el.style.backgroundColor = "white"
    })
}

function random() {
    document.querySelectorAll(".colonne").forEach(function (el) {
        let aleatoire = Math.floor(Math.random() * 10)
        if (aleatoire > 5) {
            el.style.backgroundColor = "black"    
        } else {
            el.style.backgroundColor = "white"
        }
    })
}