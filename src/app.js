/**
 * Monty Hall Simulation
 * @param {number} range - Number of simulation trials
 * @param {string} strategy - "switch" (always switch) or "stay" (always keep)
 * @returns {number} total number of wins
 */

function montyHall(range, strategy) {
  let winCount = 0;
  let loseCount = 0;
  for (let i = 0; i < range; i++) {
    let playerPick = Math.floor(Math.random() * 3); // Player chooses a random door (0,1,2)
    const award = Math.floor(Math.random() * 3); // Award (car) is behind a random door (0,1,2)

    // Host opens one empty door (not player's pick, not the award)
    let emptyDoor;
    if (playerPick === award) {
      // If player picked the award, host can open any of the 2 remaining doors
      let newArr = [0, 1, 2].filter((k) => k !== playerPick);
      emptyDoor = newArr[Math.floor(Math.random() * 2)];
    } else {
      // If player did not pick the award, host must open the only door
      // that is neither the award nor the player's pick
      let newArr = [0, 1, 2].filter((k) => k !== award && k !== playerPick);
      [emptyDoor] = newArr;
    }

    // Remaining two doors: the empty one host opened + the other closed one
    let otherDoors = [emptyDoor];
    let notEmpty = [0, 1, 2].filter((k) => k !== emptyDoor);
    otherDoors.push(notEmpty.filter((j) => j !== playerPick)[0]);

    if (strategy === "switch") {
      // Player switches to the other unopened door
      playerPick = otherDoors.filter((k) => k !== emptyDoor)[0];
      if (award === playerPick) {
        // Count win/loss
        winCount++;
      } else {
        loseCount++;
      }
    } else {
      // Strategy = stay (do not switch)
      if (playerPick === award) {
        winCount++;
      } else {
        loseCount++;
      }
    }
  }

  // Probability of winning
  const probability = (winCount / range) * 100;

  // Print results
  console.log("Trials:", range);
  console.log("Strategy:", strategy);
  console.log("winCount:", winCount);
  console.log("loseCount:", loseCount);
  console.log("Winning Probability:", probability.toFixed(2) + "%");

  // Return as object if used programmatically
  return { winCount, loseCount, probability };
}
montyHall(10000, "switch");
