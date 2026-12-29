/** The actions shown on the page. They give exactly the rows of the example tables in i18n.ts. */
export const mapCode = `export const formula: Formula = async (submission) => {
  const {region, funded_by, people} = submission.answers
  return {
    sector: 'shelter',
    region: region === 'KHK' ? 'kharkiv' : 'sumy',
    donor: funded_by === 'usaid_bha' ? 'bha' : funded_by,
    people: people,
  }
}`

export const reduceCode = `export const formula: Formula = async (rows, region, donor) => {
  return {
    region: region,
    donor: donor,
    households: rows.length,
    people: rows.reduce((total, row) => total + (row.answers.people ?? 0), 0),
  }
}`
