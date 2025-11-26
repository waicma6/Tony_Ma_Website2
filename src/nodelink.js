(function(){
    const data = {
        "nodes": [
            // Green nodes - Main Categories (Layer 1)
            { "id": "Politics", "group": 2 },
            { "id": "Competitions", "group": 2 },
            { "id": "Performance", "group": 2 },
            { "id": "Art Philosophy", "group": 2 },
            { "id": "Personal Identity", "group": 2 },
            { "id": "Critical Theory", "group": 2 },
            
            // Blue nodes - Concepts (Layer 2)
            { "id": "Private vs Public", "group": 1 },
            { "id": "Sport Psychology", "group": 1 },
            { "id": "Commercial vs Theatre", "group": 1 },
            { "id": "Subjective vs Objective", "group": 1 },
            { "id": "Agency", "group": 1 },
            { "id": "Liberation", "group": 1 },
            
            // Orange nodes - Influences (Layer 3)
            { "id": "Hannah Arendt", "group": 3 },
            { "id": "Bill Beswick", "group": 3 },
            { "id": "Charles Wong", "group": 3 },
            { "id": "Alva Noe", "group": 3 },
            { "id": "John Locke", "group": 3 },
            { "id": "Karl Marx", "group": 3 }
        ],
        "links": [
            // Layer 1 to Layer 2 connections
            { "source": "Politics", "target": "Private vs Public" },
            { "source": "Competitions", "target": "Sport Psychology" },
            { "source": "Performance", "target": "Commercial vs Theatre" },
            { "source": "Art Philosophy", "target": "Subjective vs Objective" },
            { "source": "Personal Identity", "target": "Agency" },
            { "source": "Critical Theory", "target": "Liberation" },
            
            // Layer 2 to Layer 3 connections
            { "source": "Private vs Public", "target": "Hannah Arendt" },
            { "source": "Sport Psychology", "target": "Bill Beswick" },
            { "source": "Commercial vs Theatre", "target": "Charles Wong" },
            { "source": "Subjective vs Objective", "target": "Alva Noe" },
            { "source": "Agency", "target": "John Locke" },
            { "source": "Liberation", "target": "Karl Marx" },
            
            // Connect green nodes to each other (main categories are interconnected)
            { "source": "Politics", "target": "Competitions" },
            { "source": "Politics", "target": "Performance" },
            { "source": "Politics", "target": "Art Philosophy" },
            { "source": "Politics", "target": "Personal Identity" },
            { "source": "Politics", "target": "Critical Theory" },
            { "source": "Competitions", "target": "Performance" },
            { "source": "Competitions", "target": "Art Philosophy" },
            { "source": "Competitions", "target": "Personal Identity" },
            { "source": "Competitions", "target": "Critical Theory" },
            { "source": "Performance", "target": "Art Philosophy" },
            { "source": "Performance", "target": "Personal Identity" },
            { "source": "Performance", "target": "Critical Theory" },
            { "source": "Art Philosophy", "target": "Personal Identity" },
            { "source": "Art Philosophy", "target": "Critical Theory" },
            { "source": "Personal Identity", "target": "Critical Theory" }
        ]
    };

    const svgWidth = 1000;  // Increased width for better spacing
    const svgHeight = 700;  // Increased height for better spacing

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
    const resetButton = d3.select("#vis-nodelink")
        .append("button")
        .text("Reset Zoom")
        .style("position", "absolute")
        .style("margin-top", "10px")
        .style("padding", "5px 10px")
        .on("click", () => {
            svg.transition()
                .duration(750)
                .call(zoom.transform, d3.zoomIdentity);
        });

    // Initialize simulation with better forces for 3-layer layout
    const simulation = d3.forceSimulation(data.nodes)
        .force("link", d3.forceLink().id(d => d.id).distance(120))
        .force("charge", d3.forceManyBody().strength(-400))
        .force("center", d3.forceCenter(svgWidth / 2, svgHeight / 2))
        .force("x", d3.forceX().strength(0.1))
        .force("y", d3.forceY().strength(0.1))
        .force("collision", d3.forceCollide().radius(20));

    // Set initial positions for better layer organization
    data.nodes.forEach(node => {
        if (node.group === 2) { // Green - Top layer
            node.x = Math.random() * svgWidth;
            node.y = 100 + Math.random() * 50;
        } else if (node.group === 1) { // Blue - Middle layer
            node.x = Math.random() * svgWidth;
            node.y = svgHeight / 2 + Math.random() * 50;
        } else { // Orange - Bottom layer
            node.x = Math.random() * svgWidth;
            node.y = svgHeight - 100 + Math.random() * 50;
        }
    });

    const link = g.append("g")
        .attr("class", "links")
        .selectAll("line")
        .data(data.links)
        .enter().append("line")
        .attr("class", "link")
        .attr("stroke", "#999")
        .attr("stroke-width", 1.5)
        .attr("stroke-opacity", 0.6);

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
        .attr("r", 10)
        .attr("fill", d => d.group === 1 ? "blue" : d.group === 2 ? "green" : "orange")
        .attr("stroke", "#fff")
        .attr("stroke-width", 2)
        .on("click", function(event, d) {
            event.stopPropagation();
            
            const [[x0, y0], [x1, y1]] = [[d.x - 80, d.y - 80], [d.x + 80, d.y + 80]];
            svg.transition()
                .duration(750)
                .call(zoom.transform, d3.zoomIdentity
                    .translate(svgWidth / 2, svgHeight / 2)
                    .scale(Math.min(8, 0.9 / Math.max((x1 - x0) / svgWidth, (y1 - y0) / svgHeight)))
                    .translate(-(x0 + x1) / 2, -(y0 + y1) / 2));
        });

    // Add text labels with better positioning
    node.append("text")
        .text(d => d.id)
        .attr("x", 0)
        .attr("y", 20)
        .attr("text-anchor", "middle")
        .style("font-size", "10px")
        .style("font-family", "Arial, sans-serif")
        .style("pointer-events", "none")
        .style("fill", "#333")
        .style("font-weight", "bold");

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