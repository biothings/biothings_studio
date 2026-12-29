function html2json (html) {
    // remove html tags to get a clean json doc
    html = html || '{}'
    html = html.replace(/<.*?>/g, '') // non-greedy to keep content between tags
    try {
        return JSON.parse(html)
    } catch (err) {
        console.log(`Error parsing mapping: ${err}`)
        console.log(html)
        throw err
    }
};

function getVersionAsString (obj) {
    try {
        if (typeof obj === 'object') {
            return `${obj.branch} [${obj.commit}] [${obj.date}]`
        } else {
            return obj
        }
    } catch (err) {
        console.log(`Error parsing version: ${err}`)
        return ''
    }
};

// Sources of a build which lost an unusually large part of their documents since its previous build (see
// biothings.hub.databuild.record_loss, not sent by older hubs), the largest loss first: [{name, old, new, loss}]
function lostSources (build) {
    return Object.entries(build.record_loss?.sources || {}).map(([name, counts]) => ({ name, ...counts }))
};

// What a source lost, as text: {loss: 0.6} => -60.0%
function lostPart (source) {
    return `-${(source.loss * 100).toFixed(1)}%`
};


export {
    html2json,
    getVersionAsString,
    lostSources,
    lostPart
}
