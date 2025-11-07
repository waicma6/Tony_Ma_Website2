    (function(){
  const data = {
        "nodes": [
            { "id": "Photography", "group": 2 },
            { "id": "Installation", "group": 2 },
            { "id": "Critical Theory", "group": 2 },
            { "id": "Art Philosophy", "group": 2 },
            { "id": "Life Drawing", "group": 2 },
            { "id": "Performance", "group": 2 },
            { "id": "Decisive Moment", "group": 1 },
            { "id": "Middle Finger", "group": 1 },
            { "id": "QR Code Room", "group": 1 },
            { "id": "Renaissance Art", "group": 1 },
            { "id": "Perspective", "group": 1 },
            { "id": "Somatic", "group": 1 },
            { "id": "Ansel Adams", "group": 3 },
            { "id": "Diego Velázquez", "group": 3 },
            { "id": "Koala", "group": 3 },
            { "id": "Alva Noë", "group": 3 },
            { "id": "Karl Marx", "group": 3 },
            { "id": "Faijai", "group": 3 }
        ],
        "links": [
            { "source": "Decisive Moment", "target": "Photography" },
            { "source": "Middle Finger", "target": "Installation" },
            { "source": "QR Code Room", "target": "Critical Theory" },
            { "source": "Renaissance Art", "target": "Art Philosophy" },
            { "source": "Perspective", "target": "Life Drawing" },
            { "source": "Somatic", "target": "Performance" },
            { "source": "Photography", "target": "Installation" },
            { "source": "Photography", "target": "Critical Theory" },
            { "source": "Photography", "target": "Art Philosophy" },
            { "source": "Photography", "target": "Life Drawing" },
            { "source": "Photography", "target": "Performance" },
            { "source": "Installation", "target": "Critical Theory" },
            { "source": "Installation", "target": "Art Philosophy" },
            { "source": "Installation", "target": "Life Drawing" },
            { "source": "Installation", "target": "Performance" },
            { "source": "Critical Theory", "target": "Art Philosophy" },
            { "source": "Critical Theory", "target": "Life Drawing" },
            { "source": "Critical Theory", "target": "Performance" },
            { "source": "Art Philosophy", "target": "Life Drawing" },
            { "source": "Art Philosophy", "target": "Performance" },
            { "source": "Life Drawing", "target": "Performance" },
            { "source": "Ansel Adams", "target": "Photography" },
            { "source": "Diego Velázquez", "target": "Life Drawing" },
            { "source": "Koala", "target": "Installation" },
            { "source": "Alva Noë", "target": "Art Philosophy" },
            { "source": "Karl Marx", "target": "Critical Theory" },
            { "source": "Faijai", "target": "Performance" }
        ]
    };

    // Create adjacency matrix
    const nodes = data.nodes.map(node => node.id);
    const matrix = Array.from({ length: nodes.length }, () => Array(nodes.length).fill(0));

    data.links.forEach(link => {
        const sourceIndex = nodes.indexOf(link.source);
        const targetIndex = nodes.indexOf(link.target);
        if (sourceIndex !== -1 && targetIndex !== -1) {
            matrix[sourceIndex][targetIndex] = 1; // Mark connection
        }
    });

    const matrixContainer = d3.select("#vis-matrix")
        .append("div")
        .attr("class", "matrix");

    // Create header row
    nodes.forEach((node, index) => {
        matrixContainer.append("div")
            .attr("class", "cell header")
            .text(node);
    });

    // Create matrix cells
    matrix.forEach((row, i) => {
        matrixContainer.append("div")
            .attr("class", "cell header")
            .text(nodes[i]); // Left header for each row

        row.forEach(value => {
            matrixContainer.append("div")
                .attr("class", "cell" + (value ? " active" : ""))
                .text(value ? '1' : '0'); // Display 1 for connection, 0 for no connection
        });
    });
     })();