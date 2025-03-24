// Load D3.js from CDN
const script = document.createElement('script');
script.src = 'https://d3js.org/d3.v7.min.js';
document.head.appendChild(script);

script.onload = function() {
    // Create cost comparison chart
    createCostChart();
    // Create time savings chart
    createTimeChart();
};

function createCostChart() {
    const data = [
        { process: 'Traditional AdBoard', cost: 75000 },  // Average of 50K-100K
        { process: 'Agentic AdBoard', cost: 30000 }     // Average of 20K-40K
    ];

    const margin = { top: 40, right: 20, bottom: 40, left: 60 };
    const width = 500 - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    const svg = d3.select('#visualization-container')
        .append('svg')
        .attr('width', width + margin.left + margin.right)
        .attr('height', height + margin.top + margin.bottom)
        .append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);

    // Add title
    svg.append('text')
        .attr('x', width / 2)
        .attr('y', -margin.top / 2)
        .attr('text-anchor', 'middle')
        .attr('class', 'text-xl font-bold text-purple-900')
        .text('AdBoard Cost Comparison');

    // Create scales
    const x = d3.scaleBand()
        .range([0, width])
        .padding(0.3)
        .domain(data.map(d => d.process));

    const y = d3.scaleLinear()
        .range([height, 0])
        .domain([0, d3.max(data, d => d.cost)]);

    // Add axes
    svg.append('g')
        .attr('transform', `translate(0,${height})`)
        .call(d3.axisBottom(x));

    svg.append('g')
        .call(d3.axisLeft(y)
            .tickFormat(d => `$${d/1000}K`));

    // Add bars
    svg.selectAll('rect')
        .data(data)
        .enter()
        .append('rect')
        .attr('x', d => x(d.process))
        .attr('y', d => y(d.cost))
        .attr('width', x.bandwidth())
        .attr('height', d => height - y(d.cost))
        .attr('class', 'chart-bar transition')
        .attr('rx', 6)
        .attr('ry', 6);

    // Add value labels
    svg.selectAll('.value-label')
        .data(data)
        .enter()
        .append('text')
        .attr('class', 'value-label')
        .attr('x', d => x(d.process) + x.bandwidth() / 2)
        .attr('y', d => y(d.cost) - 10)
        .attr('text-anchor', 'middle')
        .text(d => `$${d.cost/1000}K`);
}

function createTimeChart() {
    const data = [
        { label: 'Time Saved with KOL Digital Twins', value: 70 },
        { label: 'Required Process Time', value: 30 }
    ];

    const width = 300;
    const height = 300;
    const radius = Math.min(width, height) / 2;

    const svg = d3.select('#visualization-container')
        .append('svg')
        .attr('width', width)
        .attr('height', height)
        .append('g')
        .attr('transform', `translate(${width/2},${height/2})`);

    // Add title
    svg.append('text')
        .attr('x', 0)
        .attr('y', -height/2 + 20)
        .attr('text-anchor', 'middle')
        .attr('class', 'text-xl font-bold text-purple-900')
        .text('AdBoard Time Efficiency');

    const color = d3.scaleOrdinal()
        .domain(data.map(d => d.label))
        .range(['#7c3aed', '#ddd6fe']);

    const pie = d3.pie()
        .value(d => d.value);

    const arc = d3.arc()
        .innerRadius(radius * 0.6)
        .outerRadius(radius * 0.8);

    const outerArc = d3.arc()
        .innerRadius(radius * 0.9)
        .outerRadius(radius * 0.9);

    // Add the arcs
    const arcs = svg.selectAll('arc')
        .data(pie(data))
        .enter()
        .append('g')
        .attr('class', 'arc');

    arcs.append('path')
        .attr('d', arc)
        .attr('fill', d => color(d.data.label))
        .attr('class', 'transition')
        .on('mouseover', function() {
            d3.select(this)
                .attr('opacity', 0.8);
        })
        .on('mouseout', function() {
            d3.select(this)
                .attr('opacity', 1);
        });

    // Add labels
    arcs.append('text')
        .attr('transform', d => {
            const pos = outerArc.centroid(d);
            return `translate(${pos})`;
        })
        .attr('dy', '.35em')
        .attr('text-anchor', 'middle')
        .text(d => `${d.data.label}: ${d.data.value}%`);

    // Add subtitle
    svg.append('text')
        .attr('x', 0)
        .attr('y', radius + 20)
        .attr('text-anchor', 'middle')
        .attr('class', 'text-sm text-gray-600')
        .text('Based on 50 hour traditional process vs. 15 hour agentic process');
} 