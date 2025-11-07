// Sample data - replace with your actual creative work data
const creativeWorkData = [
  { year: 2018, type: 'photography', count: 5 },
  { year: 2019, type: 'sculpture', count: 3 },
  { year: 2019, type: 'photography', count: 8 },
  { year: 2020, type: 'body movement', count: 6 },
  { year: 2020, type: 'installation', count: 2 },
  { year: 2021, type: 'programming', count: 10 },
  { year: 2021, type: 'installation', count: 4 },
  { year: 2022, type: 'sculpture', count: 7 },
  { year: 2022, type: 'body movement', count: 5 },
  { year: 2023, type: 'photography', count: 12 },
  { year: 2023, type: 'programming', count: 15 },
  { year: 2024, type: 'installation', count: 8 },
  { year: 2024, type: 'body movement', count: 6 }
];

// Create container for the chart
const chartContainer = d3.select('#vis-barchart')
  .html('') // Clear existing content
  .append('div')
  .attr('class', 'chart-container');

// Set up dimensions and margins
const margin = { top: 50, right: 100, bottom: 70, left: 70 };
const width = 800 - margin.left - margin.right;
const height = 500 - margin.top - margin.bottom;

// Create SVG container
const svg = chartContainer.append('svg')
  .attr('class', 'bar-chart-svg')
  .attr('width', width + margin.left + margin.right)
  .attr('height', height + margin.top + margin.bottom)
  .append('g')
  .attr('transform', `translate(${margin.left},${margin.top})`);

// Process data - group by year and type
const years = [...new Set(creativeWorkData.map(d => d.year))].sort();
const types = [...new Set(creativeWorkData.map(d => d.type))];

// Create stacked data structure
const stackedData = d3.stack()
  .keys(types)
  .value(([year], key) => {
    const entry = creativeWorkData.find(d => d.year === year && d.type === key);
    return entry ? entry.count : 0;
  })(years.map(year => [year]));

// Color scale for different creative types
const colorScale = d3.scaleOrdinal()
  .domain(types)
  .range(['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd']);

// Scales
const xScale = d3.scaleBand()
  .domain(years)
  .range([0, width])
  .padding(0.2);

const yScale = d3.scaleLinear()
  .domain([0, d3.max(creativeWorkData, d => {
    const yearTotal = creativeWorkData.filter(item => item.year === d.year)
      .reduce((sum, item) => sum + item.count, 0);
    return yearTotal;
  }) * 1.1])
  .range([height, 0]);

// Add grid lines
svg.append('g')
  .attr('class', 'grid-lines')
  .call(d3.axisLeft(yScale)
    .tickSize(-width)
    .tickFormat('')
  )
  .selectAll('line')
  .attr('class', 'grid-line');

// Create bars
const bars = svg.selectAll('.type-layer')
  .data(stackedData)
  .enter()
  .append('g')
  .attr('class', 'type-layer')
  .attr('fill', d => colorScale(d.key));

bars.selectAll('rect')
  .data(d => d)
  .enter()
  .append('rect')
  .attr('x', d => xScale(d.data[0]))
  .attr('y', d => yScale(d[1]))
  .attr('height', d => yScale(d[0]) - yScale(d[1]))
  .attr('width', xScale.bandwidth())
  .attr('stroke', 'white')
  .attr('stroke-width', 1)
  .on('mouseover', function(event, d) {
    const year = d.data[0];
    const type = this.parentNode.__data__.key;
    const count = d[1] - d[0];
    
    if (count > 0) {
      tooltip
        .style('opacity', 1)
        .html(`
          <strong>${year}</strong>
          <div class="work-type">${type}</div>
          <div class="work-count">${count} works</div>
        `);
    }
  })
  .on('mousemove', function(event) {
    tooltip
      .style('left', (event.pageX + 10) + 'px')
      .style('top', (event.pageY - 10) + 'px');
  })
  .on('mouseout', function() {
    tooltip.style('opacity', 0);
  });

// Add axes
svg.append('g')
  .attr('class', 'x-axis')
  .attr('transform', `translate(0,${height})`)
  .call(d3.axisBottom(xScale));

svg.append('g')
  .attr('class', 'y-axis')
  .call(d3.axisLeft(yScale));

// Add labels
svg.append('text')
  .attr('class', 'x-axis-label')
  .attr('x', width / 2)
  .attr('y', height + margin.bottom - 20)
  .attr('text-anchor', 'middle')
  .text('Year');

svg.append('text')
  .attr('class', 'y-axis-label')
  .attr('transform', 'rotate(-90)')
  .attr('x', -height / 2)
  .attr('y', -margin.left + 20)
  .attr('text-anchor', 'middle')
  .text('Number of Creative Works');

// Add title
svg.append('text')
  .attr('class', 'chart-title')
  .attr('x', width / 2)
  .attr('y', -20)
  .attr('text-anchor', 'middle')
  .text('My Creative Work by Year and Type');

// Add legend
const legend = svg.selectAll('.legend')
  .data(types)
  .enter()
  .append('g')
  .attr('class', 'legend')
  .attr('transform', (d, i) => `translate(${width + 10}, ${i * 20})`);

legend.append('rect')
  .attr('x', 0)
  .attr('width', 15)
  .attr('height', 15)
  .attr('fill', d => colorScale(d));

legend.append('text')
  .attr('x', 20)
  .attr('y', 9)
  .attr('dy', '0.35em')
  .style('font-size', '10px')
  .text(d => d);

// Tooltip
const tooltip = d3.select('body')
  .append('div')
  .attr('class', 'bar-tooltip')
  .style('opacity', 0);