(function(){
  const data = {
            "name": "Learning",
            "children": [
                {
                    "name": "Programming",
                    "children": [
                        { "name": "JavaScript", "size": 50 },
                        { "name": "Processing", "size": 30 },
                        { "name": "p5.js", "size": 20 }
                    ]
                },
                {
                    "name": "History",
                    "children": [
                        { "name": "Chinese History", "size": 40 },
                        { "name": "Western History", "size": 40 }
                    ]
                },
                {
                    "name": "Art",
                    "children": [
                        { "name": "Painting", "size": 40 },
                        { "name": "Sculpture", "size": 30 },
                        { "name": "Photography", "size": 20 }
                    ]
                },
                {
                    "name": "Literature",
                    "children": [
                        { "name": "Chinese", "size": 20 },
                        { "name": "English", "size": 30 },
                        { "name": "Japanese", "size": 25 },
                        { "name": "Indian", "size": 25 }
                    ]
                }
            ]
        };

        const width = 600;
        const radius = width / 2;

        const partition = d3.partition()
            .size([2 * Math.PI, radius]);

        const root = d3.hierarchy(data)
            .sum(d => d.size)
            .sort((a, b) => b.value - a.value);

        partition(root);

        const svg = d3.select("#vis-tree")
            .append("svg")
            .attr("width", width)
            .attr("height", width)
            .append("g")
            .attr("transform", `translate(${radius},${radius})`);

        const arc = d3.arc()
            .startAngle(d => d.x0)
            .endAngle(d => d.x1)
            .innerRadius(d => d.y0)
            .outerRadius(d => d.y1);

        svg.selectAll("path")
            .data(root.descendants())
            .enter().append("path")
            .attr("d", arc)
            .attr("fill", (d) => {
                while (d.depth > 1) d = d.parent;
                return d.data.name === "Learning" ? "#69b3a2" : "#ccc";
            })
            .attr("stroke", "#fff")
            .on("click", (event, d) => {
                console.log(d.data.name);
            });

        svg.selectAll("text")
            .data(root.descendants())
            .enter().append("text")
            .attr("transform", d => {
                const x = (d.x0 + d.x1) / 2;
                const y = (d.y0 + d.y1) / 2;
                return `translate(${Math.cos(x) * (y + 10)}, ${Math.sin(x) * (y + 10)})`;
            })
            .attr("dy", "0.35em")
            .attr("text-anchor", "middle")
            .text(d => d.data.name)
            .style("visibility", d => (d.depth === 0 ? "hidden" : "visible"));
            })();