<template>
    <table class="ui small very compact blue table">
        <thead>
            <tr>
                <th>Datasource</th>
                <th>Version</th>
            </tr>
        </thead>
        <tbody v-if="build._meta">
            <tr v-for="(info,src) in build._meta.src" :key="src + Math.floor(Math.random() * 90 + 10)">
                <td style="word-break: break-all;">
                    <a :href="info.url" v-if="info.url">{{src}}</a>
                    <template v-else>{{src}}</template>
                    <span class="ui orange basic mini label lost" v-for="source in lostBy(src, info)" :key="source.name"
                        :title="lostTitle(source)">{{ lostPart(source) }}</span>
                </td>
                <td style="word-break: break-all;">{{info.version}}</td>
            </tr>
        </tbody>
        <tfoot v-else>
            <tr><th>No data</th>
                <th></th>
            </tr>
        </tfoot>
    </table>
</template>

<script>
import { lostPart, lostSources } from './utils/utils.js'

export default {
  name: 'build-sources',
  props: ['build'],
  computed: {
    // sources which lost an unusually large part of their documents since the previous build
    lost: function () {
      return lostSources(this.build)
    }
  },
  methods: {
    lostPart,
    // the ones of a datasource: itself, or its sub-sources (what the build merges, eg. ncbi_geo's gse_ncbi_geo)
    lostBy: function (src, info) {
      const merged = Object.keys((info && info.stats) || {})
      return this.lost.filter(source => source.name === src || merged.includes(source.name))
    },
    lostTitle: function (source) {
      const counts = `${this.$filters.currency(source.old, '', 0)} to ${this.$filters.currency(source.new, '', 0)}`
      return `${source.name}: from ${counts} documents since build ${this.build.record_loss.compared_with}`
    }
  }
}
</script>

<style scoped>
.lost.label {
    cursor: help;
    margin-left: .5em;
    white-space: nowrap;
}
</style>
