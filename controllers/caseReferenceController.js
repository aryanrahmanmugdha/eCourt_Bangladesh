const axios = require('axios');
const cheerio = require('cheerio');

const fetchCases = async (req, res) => {
  try {
    const { type, year, party } = req.query;
    let query = '';
    if (party) query += `${party} `;
    if (type) query += `${type} `;
    if (year) query += `${year} `;
    query = query.trim() || 'section'; 

    const baseUrl = `https://www.bdcasereference.com/?q=${encodeURIComponent(query)}`;
    let url = baseUrl;
    const cases = [];
    let page = 1;
    const minCases = 20;
    const maxPages = 50; 

    while (url && cases.length < minCases && page <= maxPages) {
      const { data } = await axios.get(url, { timeout: 10000 });
      const $ = cheerio.load(data);

      $('a.item-click.post').each((i, el) => {
        const title = $(el).find('.row.important strong').text().trim();
        const description = $(el).find('.row.important p').text().trim();
        const link = $(el).attr('href');
        const metadata = $(el).find('.br-resume span').map((j, s) => $(s).text().trim()).get().join('/');

        if (title && description && title.includes('Vs.')) {
          const vsIndex = title.indexOf('Vs.') + 3;
         
          const firstDigitIndex = title.search(/\d/);
          let fullTitle = title.substring(0, vsIndex).trim();
          let reference = '';
          if (firstDigitIndex !== -1) {
            fullTitle += ' ' + title.substring(vsIndex, firstDigitIndex).trim();
            reference = title.substring(firstDigitIndex).trim();
          } else {
            fullTitle += ' ' + title.substring(vsIndex).trim();
          }

          const parties = fullTitle.split('Vs.').map(p => p.trim());
          let section = '', act = '', division = '', extractedYear = '';
          const metaParts = metadata.split('/');
          if (metaParts.length >= 4) {
            division = metaParts[0].trim();
            act = metaParts[2].trim();
            section = metaParts[3].trim().replace('Section ', '');
          }
          const yearMatch = reference.match(/(\d+)/); 
          if (yearMatch) extractedYear = yearMatch[1];

          cases.push({
            title: fullTitle, 
            description,
            section,
            act,
            division,
            parties,
            year: extractedYear,
            reference, 
            url: link ? (link.startsWith('http') ? link : `https://www.bdcasereference.com${link}`) : ''
          });
        }
      });

      const nextLink = $('a.next-page, a.pagination-next, .pagination .next').attr('href');
      url = nextLink ? `https://www.bdcasereference.com${nextLink}` : null;
      console.log('Next page URL:', url);
      page++;
      await new Promise(resolve => setTimeout(resolve, 2000));
    }

    console.log('Total cases fetched:', cases.length);
    res.json({ cases });
  } catch (error) {
    console.error('Error fetching cases:', error);
    res.status(500).json({ message: 'Server error during fetching cases' });
  }
};

module.exports = { fetchCases };