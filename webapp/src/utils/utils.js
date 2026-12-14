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

// Sources of a build which lost an unusually large part of their documents since its previous build,
// as the hub found when the build was merged (see biothings.hub.databuild.record_loss), the ones which
// lost the largest part first: [{name, old, new, loss}], where loss is a part of old (0.6 for 60%).
// Empty when the build didn't lose any, and with hubs which don't check that
function lostSources (build) {
    const sources = (build && build.record_loss && build.record_loss.sources) || {}
    return Object.keys(sources)
        .map(name => ({ name, ...sources[name] }))
        .sort((a, b) => b.loss - a.loss || a.name.localeCompare(b.name))
};

// What a source lost, as text: {loss: 0.5942} => -59.4%
function lostPart (source) {
    return `-${(source.loss * 100).toFixed(1)}%`
};


export {
    html2json,
    getVersionAsString,
    lostSources,
    lostPart,
}
