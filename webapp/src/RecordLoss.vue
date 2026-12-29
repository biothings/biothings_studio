<template>
    <div v-if="lost.length && display === 'label'" class="record-loss-label" :title="`${summary} ${previous}: ${named}`">
        <i class="orange exclamation triangle icon"></i><b>Record loss</b> in {{ counted }}
    </div>
    <div v-else-if="lost.length" class="ui orange message record-loss" :class="{ small: display === 'message' }">
        <div class="header">
            <i class="exclamation triangle icon"></i>Record loss: review this build before releasing it
        </div>
        <p v-if="display === 'table'">
            {{ summary }} <router-link :to="'/build/' + previous">{{ previous }}</router-link>:
        </p>
        <p v-else>{{ summary }} {{ previous }}: {{ named }}</p>
        <table class="ui small very compact collapsing table" v-if="display === 'table'">
            <thead>
                <tr>
                    <th>Datasource</th>
                    <th class="right aligned">Previous build</th>
                    <th class="right aligned">This build</th>
                    <th class="right aligned">Lost</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="source in lost" :key="source.name">
                    <td>{{ source.name }}</td>
                    <td class="right aligned">{{ $filters.currency(source.old, '', 0) }}</td>
                    <td class="right aligned">{{ $filters.currency(source.new, '', 0) }}</td>
                    <td class="right aligned"><b>{{ lostPart(source) }}</b></td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script>
import { lostPart, lostSources } from './utils/utils.js'

// Sources of a build which lost an unusually large part of their documents since its previous build, if any:
// a label on the build's card, a table on its page, a message where it's about to be published

const MAX_NAMED = 3 // sources named in a sentence, the table has them all

export default {
  name: 'record-loss',
  props: {
    build: { type: Object, required: true },
    display: { type: String, default: 'message' } // label, table or message
  },
  computed: {
    lost: function () {
      return lostSources(this.build)
    },
    previous: function () {
      return this.build.record_loss.compared_with
    },
    counted: function () {
      return `${this.lost.length} source${this.lost.length > 1 ? 's' : ''}`
    },
    // eg. 2 sources lost 10% or more of their documents since build
    summary: function () {
      const threshold = +(this.build.record_loss.threshold * 100).toFixed(2)
      const whose = this.lost.length > 1 ? 'their' : 'its'
      return `${this.counted} lost ${threshold}% or more of ${whose} documents since build`
    },
    // eg. mondo -57.7%, hpo -20.0%, umls -12.5% and 2 more
    named: function () {
      const named = this.lost.slice(0, MAX_NAMED).map(source => `${source.name} ${lostPart(source)}`).join(', ')
      const more = this.lost.length - MAX_NAMED
      return more > 0 ? `${named} and ${more} more` : named
    }
  },
  methods: {
    lostPart
  }
}
</script>

<style scoped>
.record-loss-label {
    color: #f2711c;
    cursor: help;
    margin-top: .3em;
}
.record-loss table {
    margin-top: 0;
}
</style>
