 // Sample Data: Types of creative work and their proportion (e.g., hours spent or projects completed)
        
 (function(){
 const data = [
            { type: "Writing (Fiction)", value: 30 },
            { type: "Digital Art", value: 25 },
            { type: "Music Production", value: 15 },
            { type: "Coding/Development", value: 20 },
            { type: "Video Editing", value: 10 },
        ];

        // 1. Setup Dimensions
        const width = 450;
        const height = 450;
        const margin = 40;

        // The radius of the pie chart is half the smallest dimension
        const radius = Math.min(width, height) / 2 - margin;

        // 2. Select the container and append the SVG
        const svg = d3.select("#vis-piechart")
            .append("svg")
                .attr("viewBox", `0 0 ${width} ${height}`) // Makes the SVG responsive
                .attr("preserveAspectRatio", "xMidYMid meet")
                .style("display", "block")
                .style("margin", "auto")
            .append("g")
                .attr("transform", `translate(${width / 2}, ${height / 2})`); // Move center of group to the center of the SVG

        // 3. Define Color Scale
        // Use a standard D3 categorical color scheme
        const color = d3.scaleOrdinal()
            .domain(data.map(d => d.type))
            .range(d3.schemeCategory10);

        // 4. Compute the pie layout
        const pie = d3.pie()
            .sort(null) // Do not sort the data
            .value(d => d.value);

        const data_ready = pie(data);

        // 5. Define the Arc Generator
        const arc = d3.arc()
            .innerRadius(0) // Solid pie chart (no hole)
            .outerRadius(radius);

        // Define an arc generator for positioning labels slightly outside the slice
        const outerArc = d3.arc()
            .innerRadius(radius * 0.9)
            .outerRadius(radius * 0.9);


        // 6. Draw the Slices (Paths)
        svg
            .selectAll('g.slice')
            .data(data_ready)
            .join('g')
                .attr('class', 'slice')
            .append('path')
                .attr('d', arc)
                .attr('fill', d => color(d.data.type))
                .attr("stroke", "white")
                .style("stroke-width", "2px")
                .style("opacity", 0.8);

        // 7. Add Labels (Text)
        svg
            .selectAll('g.slice')
            .append('text')
                .attr('class', 'label-text')
                .attr("transform", function(d) {
                    // Calculate the centroid of the arc for positioning the text
                    return `translate(${arc.centroid(d)})`;
                })
                .attr("text-anchor", "middle")
                .text(function(d) {
                    // Display the percentage value
                    const total = d3.sum(data, d => d.value);
                    const percentage = (d.data.value / total) * 100;
                    return percentage.toFixed(1) + "%";
                })
                .style("fill", "white")
                .style("font-weight", "bold")
                .style("font-size", "12px");


        // 8. Generate Legend
        const legendContainer = d3.select("#pie-chart")
            .append("div")
            .attr("class", "legend-container");

        data.forEach(item => {
            const legendItem = legendContainer.append("div")
                .attr("class", "legend-item");

            legendItem.append("div")
                .attr("class", "legend-color")
                .style("background-color", color(item.type));

            legendItem.append("span")
                .text(`${item.type} (${item.value} units)`);
        });
// Initial draw
drawScatterplot(data);

// Handle resizing for responsiveness
window.addEventListener('resize', () => {
            drawScatterplot(data)})
})();