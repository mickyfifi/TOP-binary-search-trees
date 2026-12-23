import Tree from './Tree.js';

function RandomNumber(min, max, exclusions) {
    var exclusionsSorted = exclusions.concat().sort(function(a, b) {
        return a - b
    });

    var logicalMax = max - exclusionsSorted.length;
    var randomNumber = Math.floor(Math.random() * (logicalMax - min + 1)) + min;

    for(var i = 0; i < exclusionsSorted.length; i++) {
        if (randomNumber >= exclusionsSorted[i]) {
            randomNumber++;
        }
    }

    return randomNumber;
}


function getArrOf100() {
    const result = [];

    for (let i = 0; i < 100; i++) {
        result.push(RandomNumber(1, 100, result));
    }

    return result;
}

export function generateSample() {
  const arraySample = getArrOf100();
  const tree = new Tree(arraySample);

  console.log('array', arraySample);

  tree.prettyPrint(tree.root);

  console.log('is Balanced? - ', tree.isBalanced());

  const strings = [];
  const addToStringsCb = (value) => strings.push(value);

  tree.levelOrderForEach(addToStringsCb);
  console.log('Level Order: \n' + strings.join(','))
  strings.length = 0;

  tree.preOrderForEach(addToStringsCb);
  console.log('Pre Order: \n' + strings.join(','))
  strings.length = 0;

  tree.inOrderForEach(addToStringsCb);
  console.log('In Order: \n' + strings.join(','))
  strings.length = 0;

  tree.insert(101);
  tree.insert(102);

  console.log('is Balanced? - ', tree.isBalanced());
  tree.rebalance();
  console.log('is Balanced? after rebalance - ', tree.isBalanced());

  tree.levelOrderForEach(addToStringsCb);
  console.log('Level Order: \n' + strings.join(','))
  strings.length = 0;

  tree.preOrderForEach(addToStringsCb);
  console.log('Pre Order: \n' + strings.join(','))
  strings.length = 0;

  tree.inOrderForEach(addToStringsCb);
  console.log('In Order: \n' + strings.join(','))
  strings.length = 0;

}

