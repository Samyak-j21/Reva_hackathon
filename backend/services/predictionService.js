const { exec } = require("child_process");

function getPricePrediction() {

  return new Promise((resolve, reject) => {

    exec(
      "python ../ai-model/predict.py",
      (error, stdout, stderr) => {

        if (error) {
          reject(error);
          return;
        }

        try {

          const result = JSON.parse(stdout);

          resolve(result);

        } catch (err) {

          reject(err);

        }

      }
    );

  });

}

module.exports = getPricePrediction;