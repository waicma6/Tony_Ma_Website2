 const nodes = [
        "Photography", "Installation", "Critical Theory", "Art Philosophy",
        "Life Drawing", "Performance", "Decisive Moment", "Middle Finger",
        "QR Code Room", "Renaissance Art", "Perspective", "Somatic",
        "Ansel Adams", "Diego Velázquez", "Koala", "Alva Noë",
        "Karl Marx", "Faijai"
    ];

    const links = [
        { source: "Decisive Moment", target: "Photography" },
        { source: "Middle Finger", target: "Installation" },
        { source: "QR Code Room", target: "Critical Theory" },
        { source: "Renaissance Art", target: "Art Philosophy" },
        { source: "Perspective", target: "Life Drawing" },
        { source: "Somatic", target: "Performance" },
        { source: "Photography", target: "Installation" },
        { source: "Photography", target: "Critical Theory" },
        { source: "Photography", target: "Art Philosophy" },
        { source: "Photography", target: "Life Drawing" },
        { source: "Photography", target: "Performance" },
        { source: "Installation", target: "Critical Theory" },
        { source: "Installation", target: "Art Philosophy" },
        { source: "Installation", target: "Life Drawing" },
        { source: "Installation", target: "Performance" },
        { source: "Critical Theory", target: "Art Philosophy" },
        { source: "Critical Theory", target: "Life Drawing" },
        { source: "Critical Theory", target: "Performance" },
        { source: "Art Philosophy", target: "Life Drawing" },
        { source: "Art Philosophy", target: "Performance" },
        { source: "Life Drawing", target: "Performance" },
        { source: "Ansel Adams", target: "Photography" },
        { source: "Diego Velázquez", target: "Life Drawing" },
        { source: "Koala", target: "Installation" },
        { source: "Alva Noë", target: "Art Philosophy" },
        { source: "Karl Marx", target: "Critical Theory" },
        { source: "Faijai", target: "Performance" }
    ];

    // Create an adjacency matrix
    const matrix = Array.from({ length: nodes.length }, () => Array(nodes.length).fill(0));

    links.forEach(link => {
        const sourceIndex = nodes.indexOf(link.source);
        const targetIndex = nodes.indexOf(link.target);
        matrix[sourceIndex][targetIndex] = 1; // Mark connection
    });

    const matrixContainer = d3.select("#vis-matrix")
        .append("div")
        .attr("class", "matrix");

    // Create header row for the matrix
    matrixContainer.append("div")
        .attr("class", "cell header")
        .text(""); // Top-left cell

    nodes.forEach(node => {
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
                .text(value);
        });
    });