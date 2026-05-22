"use strict";

const tiles = []; // タイル配列

function init() {

  let table = document.getElementById("table");

  // 表示するアルファベット
  const chars = [
    "", "A", "B", "C",
    "D", "E", "F", "G",
    "H", "I", "J", "K",
    "L", "M", "N", "O"
  ];

  for (let i = 0; i < 4; i++) {

    let tr = document.createElement("tr");

    for (let j = 0; j < 4; j++) {

      let td = document.createElement("td");

      let index = i * 4 + j;

      td.className = "tile";

      td.index = index;

      td.value = index;

      // 数字ではなくアルファベット表示
      td.textContent = chars[index];

      td.onclick = click;

      tr.appendChild(td);

      tiles.push(td);

    }

    table.appendChild(tr);

  }

  // シャッフル
  for (let i = 0; i < 1000; i++) {

    click({
      target: {
        index: Math.floor(Math.random() * 16)
      }
    });

  }

}

function click(e) {

  let i = e.target.index;

  if (i - 4 >= 0 && tiles[i - 4].value == 0) {

    swap(i, i - 4);

  } else if (i + 4 < 16 && tiles[i + 4].value == 0) {

    swap(i, i + 4);

  } else if (i % 4 != 0 && tiles[i - 1].value == 0) {

    swap(i, i - 1);

  } else if (i % 4 != 3 && tiles[i + 1].value == 0) {

    swap(i, i + 1);

  }

}

// タイル交換
function swap(i, j) {

  let tmpText = tiles[i].textContent;

  let tmpValue = tiles[i].value;

  tiles[i].textContent = tiles[j].textContent;

  tiles[i].value = tiles[j].value;

  tiles[j].textContent = tmpText;

  tiles[j].value = tmpValue;

}