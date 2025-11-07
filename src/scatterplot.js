// Sample Data showing perfect positive correlation

 const data = [
            { year: 2019, number: 10 },
            { year: 2020, number: 15 },
            { year: 2021, number: 20 },
            { year: 2022, number: 25 },
            { year: 2023, number: 30 },
            { year: 2024, number: 35 },
            { year: 2025, number: 40 }
        ];

        const width = 600;
        const height = 400;
        const margin = { top: 20, right: 30, bottom: 40, left: 40 };

        const svg = d3.select("#vis-scatterplot")
            .append("svg")
            .attr("width", width)
            .attr("height", height);

        const x = d3.scaleLinear()
            .domain(d3.extent(data, d => d.year))
            .range([margin.left, width - margin.right]);

        const y = d3.scaleLinear()
            .domain([0, d3.max(data, d => d.number)])
            .range([height - margin.bottom, margin.top]);

        svg.append("g")
            .attr("transform", `translate(0,${height - margin.bottom})`)
            .call(d3.axisBottom(x).ticks(6).tickFormat(d3.format("d")));

        svg.append("g")
            .attr("transform", `translate(${margin.left},0)`)
            .call(d3.axisLeft(y));

        svg.selectAll("circle")
            .data(data)
            .enter().append("circle")
            .attr("cx", d => x(d.year))
            .attr("cy", d => y(d.number))
            .attr("r", 5)
            .attr("fill", "#69b3a2");

        svg.selectAll("text")
            .data(data)
            .enter().append("text")
            .attr("x", d => x(d.year))
            .attr("y", d => y(d.number) - 10)
            .attr("text-anchor", "middle")
            .text(d => d.number);