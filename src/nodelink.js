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

    const svgWidth = 800;
    const svgHeight = 600;

    const svg = d3.select("#vis-nodelink")
        .append("svg")
        .attr("width", svgWidth)
        .attr("height", svgHeight);

    // Create a container for zoomable content
    const g = svg.append("g");

    // Set up zoom behavior
    const zoom = d3.zoom()
        .scaleExtent([0.1, 4])
        .on("zoom", (event) => {
            g.attr("transform", event.transform);
        });

    svg.call(zoom);

    // Add reset zoom button
    const resetButton = d3.select("body")
        .append("button")
        .text("Reset Zoom")
        .style("position", "absolute")
        .style("top", "10px")
        .style("left", "10px")
        .on("click", () => {
            svg.transition()
                .duration(750)
                .call(zoom.transform, d3.zoomIdentity);
        });

    const simulation = d3.forceSimulation(data.nodes)
        .force("link", d3.forceLink().id(d => d.id).distance(100))
        .force("charge", d3.forceManyBody().strength(-300))
        .force("center", d3.forceCenter(svgWidth / 2, svgHeight / 2));

    const link = g.append("g")
        .attr("class", "links")
        .selectAll("line")
        .data(data.links)
        .enter().append("line")
        .attr("class", "link")
        .attr("stroke", "black");

    const node = g.append("g")
        .attr("class", "nodes")
        .selectAll("g")
        .data(data.nodes)
        .enter().append("g")
        .attr("class", "node-group")
        .style("cursor", "pointer")
        .call(d3.drag()
            .on("start", dragstarted)
            .on("drag", dragged)
            .on("end", dragended));

    node.append("circle")
        .attr("class", "node")
        .attr("r", 8)
        .attr("fill", d => d.group === 1 ? "blue" : d.group === 2 ? "green" : "orange")
        .on("click", function(event, d) {
            // Prevent drag event from firing when clicking
            event.stopPropagation();
            
            // Zoom to the clicked node
            const [[x0, y0], [x1, y1]] = [[d.x - 50, d.y - 50], [d.x + 50, d.y + 50]];
            svg.transition()
                .duration(750)
                .call(zoom.transform, d3.zoomIdentity
                    .translate(svgWidth / 2, svgHeight / 2)
                    .scale(Math.min(8, 0.9 / Math.max((x1 - x0) / svgWidth, (y1 - y0) / svgHeight)))
                    .translate(-(x0 + x1) / 2, -(y0 + y1) / 2));
        });

    node.append("text")
        .text(d => d.id)
        .attr("x", 0)
        .attr("y", 15)
        .style("pointer-events", "none"); // Make text not interfere with clicks

    simulation
        .nodes(data.nodes)
        .on("tick", ticked);

    simulation.force("link")
        .links(data.links);

    function ticked() {
        link
            .attr("x1", d => d.source.x)
            .attr("y1", d => d.source.y)
            .attr("x2", d => d.target.x)
            .attr("y2", d => d.target.y);

        node
            .attr("transform", d => `translate(${d.x},${d.y})`);
    }

    function dragstarted(event) {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        event.subject.fx = event.subject.x;
        event.subject.fy = event.subject.y;
    }

    function dragged(event) {
        event.subject.fx = event.x;
        event.subject.fy = event.y;
    }

    function dragended(event) {
        if (!event.active) simulation.alphaTarget(0);
        event.subject.fx = null;
        event.subject.fy = null;
    }
})();