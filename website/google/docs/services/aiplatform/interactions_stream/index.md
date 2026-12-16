--- 
title: interactions_stream
hide_title: false
hide_table_of_contents: false
keywords:
  - interactions_stream
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the interactions_stream resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>interactions_stream</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="interactions_stream" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.interactions_stream" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_stream"
    values={[
        { label: 'get_stream', value: 'get_stream' }
    ]}
>
<TabItem value="get_stream">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="errorEvent" /></td>
    <td><code>object</code></td>
    <td>The error event data, used for error events. (id: GenaiVertexV1ErrorEvent)</td>
</tr>
<tr>
    <td><CopyableCode code="eventId" /></td>
    <td><code>string</code></td>
    <td>The event_id token to be used to resume the interaction stream, from this event.</td>
</tr>
<tr>
    <td><CopyableCode code="interactionCompletedEvent" /></td>
    <td><code>object</code></td>
    <td>The interaction data, used for interaction.completed events. Used when steps are enabled. (id: GenaiVertexV1InteractionCompletedSseEvent)</td>
</tr>
<tr>
    <td><CopyableCode code="interactionCreatedEvent" /></td>
    <td><code>object</code></td>
    <td>The interaction data, used for interaction.created events. Used when steps are enabled. (id: GenaiVertexV1InteractionCreatedSseEvent)</td>
</tr>
<tr>
    <td><CopyableCode code="interactionStatusUpdate" /></td>
    <td><code>object</code></td>
    <td>The interaction status data, used for interaction.status_update events. (id: GenaiVertexV1InteractionStatusUpdate)</td>
</tr>
<tr>
    <td><CopyableCode code="stepDelta" /></td>
    <td><code>object</code></td>
    <td>The step delta data, used for step.delta events. Step-based streaming event, used when steps are enabled. (id: GenaiVertexV1StepDelta)</td>
</tr>
<tr>
    <td><CopyableCode code="stepStart" /></td>
    <td><code>object</code></td>
    <td>The step start data, used for step.start events. Step-based streaming event, used when steps are enabled. (id: GenaiVertexV1StepStart)</td>
</tr>
<tr>
    <td><CopyableCode code="stepStop" /></td>
    <td><code>object</code></td>
    <td>The step stop data, used for step.stop events. Step-based streaming event, used when steps are enabled. (id: GenaiVertexV1StepStop)</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get_stream"><CopyableCode code="get_stream" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-interactions_id"><code>interactions_id</code></a></td>
    <td><a href="#parameter-last_event_id"><code>last_event_id</code></a>, <a href="#parameter-stream"><code>stream</code></a></td>
    <td>Fully typed proto, streaming version of GetInteraction that returns Interaction proto.</td>
</tr>
<tr>
    <td><a href="#create_stream"><CopyableCode code="create_stream" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates an interaction and streams the response.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-interactions_id">
    <td><CopyableCode code="interactions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: interactionsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-last_event_id">
    <td><CopyableCode code="last_event_id" /></td>
    <td><code>string</code></td>
    <td> (wire: lastEventId)</td>
</tr>
<tr id="parameter-stream">
    <td><CopyableCode code="stream" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get_stream"
    values={[
        { label: 'get_stream', value: 'get_stream' }
    ]}
>
<TabItem value="get_stream">

Fully typed proto, streaming version of GetInteraction that returns Interaction proto.

```sql
SELECT
errorEvent,
eventId,
interactionCompletedEvent,
interactionCreatedEvent,
interactionStatusUpdate,
stepDelta,
stepStart,
stepStop
FROM google.aiplatform.interactions_stream
WHERE interactions_id = '{{ interactions_id }}' -- required
AND last_event_id = '{{ last_event_id }}'
AND stream = '{{ stream }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create_stream"
    values={[
        { label: 'create_stream', value: 'create_stream' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create_stream">

Creates an interaction and streams the response.

```sql
INSERT INTO google.aiplatform.interactions_stream (
data__background,
data__interaction,
data__store,
data__stream,
locations_id,
projectsId
)
SELECT 
{{ background }},
'{{ interaction }}',
{{ store }},
{{ stream }},
'{{ locations_id }}',
'{{ projectsId }}'
RETURNING
errorEvent,
eventId,
interactionCompletedEvent,
interactionCreatedEvent,
interactionStatusUpdate,
stepDelta,
stepStart,
stepStop
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: interactions_stream
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the interactions_stream resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the interactions_stream resource.
    - name: background
      value: {{ background }}
      description: |
        Input only. Whether to run the model interaction in the background.
    - name: interaction
      description: |
        The interaction to create.
      value:
        agentInteraction:
          agent: "{{ agent }}"
          antigravityConfig:
            maxTotalTokens: "{{ maxTotalTokens }}"
            model: "{{ model }}"
          codeMenderConfig:
            findRequest:
              description: "{{ description }}"
              findingId: "{{ findingId }}"
              mode: "{{ mode }}"
              sourceFiles:
                - content: "{{ content }}"
                  path: "{{ path }}"
            fixRequest:
              description: "{{ description }}"
              findingId: "{{ findingId }}"
              sourceFiles:
                - content: "{{ content }}"
                  path: "{{ path }}"
            model: "{{ model }}"
            sessionConfig:
              maxRounds: {{ maxRounds }}
            sessionId: "{{ sessionId }}"
          deepResearchConfig:
            collaborativePlanning: {{ collaborativePlanning }}
            enableBigqueryTool: {{ enableBigqueryTool }}
            thinkingSummaries: "{{ thinkingSummaries }}"
            visualization: "{{ visualization }}"
          dynamicConfig:
            config:
              fields:
                - name: "{{ name }}"
                  value:
                    boolValue: {{ boolValue }}
                    contentValue: "{{ contentValue }}"
                    listValue: "{{ listValue }}"
                    nullValue: "{{ nullValue }}"
                    numberValue: {{ numberValue }}
                    stringValue: "{{ stringValue }}"
                    structValue: "{{ structValue }}"
        content:
          audio:
            channels: {{ channels }}
            data: "{{ data }}"
            mimeTypeString: "{{ mimeTypeString }}"
            processingConfig:
              static:
                endOffset: "{{ endOffset }}"
                startOffset: "{{ startOffset }}"
            processingType: "{{ processingType }}"
            sampleRate: {{ sampleRate }}
            uri: "{{ uri }}"
          document:
            data: "{{ data }}"
            mimeTypeString: "{{ mimeTypeString }}"
            processingConfig:
              static:
                pageOptions: "{{ pageOptions }}"
                spreadsheetOptions: "{{ spreadsheetOptions }}"
            processingType: "{{ processingType }}"
            resolution: "{{ resolution }}"
            uri: "{{ uri }}"
          image:
            data: "{{ data }}"
            mimeTypeString: "{{ mimeTypeString }}"
            resolution: "{{ resolution }}"
            uri: "{{ uri }}"
          text:
            annotations:
              - endIndex: {{ endIndex }}
                fileCitation:
                  customMetadata: "{{ customMetadata }}"
                  documentUri: "{{ documentUri }}"
                  fileName: "{{ fileName }}"
                  mediaId: "{{ mediaId }}"
                  pageNumber: {{ pageNumber }}
                  source: "{{ source }}"
                placeCitation:
                  name: "{{ name }}"
                  placeId: "{{ placeId }}"
                  reviewSnippets: "{{ reviewSnippets }}"
                  url: "{{ url }}"
                speechMetadata:
                  speaker: "{{ speaker }}"
                  style: "{{ style }}"
                startIndex: {{ startIndex }}
                urlCitation:
                  title: "{{ title }}"
                  url: "{{ url }}"
                wordInfo:
                  endOffset: "{{ endOffset }}"
                  speaker: "{{ speaker }}"
                  startOffset: "{{ startOffset }}"
                  text: "{{ text }}"
            text: "{{ text }}"
          video:
            data: "{{ data }}"
            mimeTypeString: "{{ mimeTypeString }}"
            name: "{{ name }}"
            processingConfig:
              static:
                contentLayers: "{{ contentLayers }}"
                endOffset: "{{ endOffset }}"
                fps: {{ fps }}
                startOffset: "{{ startOffset }}"
            processingType: "{{ processingType }}"
            resolution: "{{ resolution }}"
            uri: "{{ uri }}"
        continuationToken: "{{ continuationToken }}"
        created: "{{ created }}"
        envId: "{{ envId }}"
        environmentId: "{{ environmentId }}"
        errors:
          - code: "{{ code }}"
            message: "{{ message }}"
        id: "{{ id }}"
        labels: "{{ labels }}"
        modelInteraction:
          generationConfig:
            maxOutputTokens: {{ maxOutputTokens }}
            seed: {{ seed }}
            stopSequences:
              - "{{ stopSequences }}"
            structuredSpeechConfig:
              speakers:
                - language: "{{ language }}"
                  speaker: "{{ speaker }}"
                  voice: "{{ voice }}"
            temperature: {{ temperature }}
            thinkingLevel: "{{ thinkingLevel }}"
            thinkingSummaries: "{{ thinkingSummaries }}"
            toolChoiceConfig:
              allowedTools:
                mode: "{{ mode }}"
                tools: "{{ tools }}"
            toolChoiceMode: "{{ toolChoiceMode }}"
            topP: {{ topP }}
            transcriptionConfig:
              adaptationPhrases:
                - "{{ adaptationPhrases }}"
              customVocabulary:
                - "{{ customVocabulary }}"
              diarizationMode: "{{ diarizationMode }}"
              languageCodes:
                - "{{ languageCodes }}"
              modeConfig:
                smart: "{{ smart }}"
                verbatim: "{{ verbatim }}"
              modeEnum: "{{ modeEnum }}"
              timestampGranularities:
                - "{{ timestampGranularities }}"
            videoConfig:
              task: "{{ task }}"
          model: "{{ model }}"
        previousInteractionId: "{{ previousInteractionId }}"
        responseFormatList:
          responseFormats:
            - audio:
                bitRate: {{ bitRate }}
                delivery: "{{ delivery }}"
                mimeType: "{{ mimeType }}"
                sampleRate: {{ sampleRate }}
              image:
                aspectRatio: "{{ aspectRatio }}"
                delivery: "{{ delivery }}"
                imageSize: "{{ imageSize }}"
                mimeType: "{{ mimeType }}"
              structValue:
                fields:
                  - name: "{{ name }}"
                    value:
                      boolValue: {{ boolValue }}
                      contentValue: "{{ contentValue }}"
                      listValue: "{{ listValue }}"
                      nullValue: "{{ nullValue }}"
                      numberValue: {{ numberValue }}
                      stringValue: "{{ stringValue }}"
                      structValue: "{{ structValue }}"
              text:
                mimeType: "{{ mimeType }}"
                schema:
                  fields: "{{ fields }}"
              video:
                aspectRatio: "{{ aspectRatio }}"
                delivery: "{{ delivery }}"
                duration: "{{ duration }}"
                gcsUri: "{{ gcsUri }}"
                resolution: "{{ resolution }}"
        responseFormatSingleton:
          audio:
            bitRate: {{ bitRate }}
            delivery: "{{ delivery }}"
            mimeType: "{{ mimeType }}"
            sampleRate: {{ sampleRate }}
          image:
            aspectRatio: "{{ aspectRatio }}"
            delivery: "{{ delivery }}"
            imageSize: "{{ imageSize }}"
            mimeType: "{{ mimeType }}"
          structValue:
            fields:
              - name: "{{ name }}"
                value:
                  boolValue: {{ boolValue }}
                  contentValue: "{{ contentValue }}"
                  listValue: "{{ listValue }}"
                  nullValue: "{{ nullValue }}"
                  numberValue: {{ numberValue }}
                  stringValue: "{{ stringValue }}"
                  structValue: "{{ structValue }}"
          text:
            mimeType: "{{ mimeType }}"
            schema:
              fields:
                - name: "{{ name }}"
                  value:
                    boolValue: {{ boolValue }}
                    contentValue: "{{ contentValue }}"
                    listValue: "{{ listValue }}"
                    nullValue: "{{ nullValue }}"
                    numberValue: {{ numberValue }}
                    stringValue: "{{ stringValue }}"
                    structValue: "{{ structValue }}"
          video:
            aspectRatio: "{{ aspectRatio }}"
            delivery: "{{ delivery }}"
            duration: "{{ duration }}"
            gcsUri: "{{ gcsUri }}"
            resolution: "{{ resolution }}"
        safetySettings:
          - method: "{{ method }}"
            threshold: "{{ threshold }}"
            type: "{{ type }}"
        serviceTier: "{{ serviceTier }}"
        status: "{{ status }}"
        stepList:
          steps:
            - modelOutput:
                content:
                  - audio:
                      channels: {{ channels }}
                      data: "{{ data }}"
                      mimeTypeString: "{{ mimeTypeString }}"
                      processingConfig: "{{ processingConfig }}"
                      processingType: "{{ processingType }}"
                      sampleRate: {{ sampleRate }}
                      uri: "{{ uri }}"
                    document:
                      data: "{{ data }}"
                      mimeTypeString: "{{ mimeTypeString }}"
                      processingConfig: "{{ processingConfig }}"
                      processingType: "{{ processingType }}"
                      resolution: "{{ resolution }}"
                      uri: "{{ uri }}"
                    image:
                      data: "{{ data }}"
                      mimeTypeString: "{{ mimeTypeString }}"
                      resolution: "{{ resolution }}"
                      uri: "{{ uri }}"
                    text:
                      annotations: "{{ annotations }}"
                      text: "{{ text }}"
                    video:
                      data: "{{ data }}"
                      mimeTypeString: "{{ mimeTypeString }}"
                      name: "{{ name }}"
                      processingConfig: "{{ processingConfig }}"
                      processingType: "{{ processingType }}"
                      resolution: "{{ resolution }}"
                      uri: "{{ uri }}"
                error:
                  code: {{ code }}
                  details: "{{ details }}"
                  message: "{{ message }}"
              thought:
                signature: "{{ signature }}"
                summary:
                  - audio:
                      channels: {{ channels }}
                      data: "{{ data }}"
                      mimeTypeString: "{{ mimeTypeString }}"
                      processingConfig: "{{ processingConfig }}"
                      processingType: "{{ processingType }}"
                      sampleRate: {{ sampleRate }}
                      uri: "{{ uri }}"
                    document:
                      data: "{{ data }}"
                      mimeTypeString: "{{ mimeTypeString }}"
                      processingConfig: "{{ processingConfig }}"
                      processingType: "{{ processingType }}"
                      resolution: "{{ resolution }}"
                      uri: "{{ uri }}"
                    image:
                      data: "{{ data }}"
                      mimeTypeString: "{{ mimeTypeString }}"
                      resolution: "{{ resolution }}"
                      uri: "{{ uri }}"
                    text:
                      annotations: "{{ annotations }}"
                      text: "{{ text }}"
                    video:
                      data: "{{ data }}"
                      mimeTypeString: "{{ mimeTypeString }}"
                      name: "{{ name }}"
                      processingConfig: "{{ processingConfig }}"
                      processingType: "{{ processingType }}"
                      resolution: "{{ resolution }}"
                      uri: "{{ uri }}"
              toolCall:
                codeExecutionCall:
                  arguments: "{{ arguments }}"
                fileSearchCall: "{{ fileSearchCall }}"
                functionCall:
                  arguments: "{{ arguments }}"
                  name: "{{ name }}"
                googleMapsCall:
                  arguments: "{{ arguments }}"
                googleSearchCall:
                  arguments: "{{ arguments }}"
                  searchType: "{{ searchType }}"
                id: "{{ id }}"
                processingCall: "{{ processingCall }}"
                retrievalCall:
                  arguments: "{{ arguments }}"
                  retrievalType: "{{ retrievalType }}"
                signature: "{{ signature }}"
                urlContextCall:
                  arguments: "{{ arguments }}"
              toolResult:
                callId: "{{ callId }}"
                codeExecutionResult:
                  content: "{{ content }}"
                  isError: {{ isError }}
                  result: "{{ result }}"
                fileSearchResult: "{{ fileSearchResult }}"
                functionResult:
                  isError: {{ isError }}
                  name: "{{ name }}"
                  result: "{{ result }}"
                googleMapsResult:
                  result: "{{ result }}"
                googleSearchResult:
                  isError: {{ isError }}
                  result: "{{ result }}"
                processingResult: "{{ processingResult }}"
                retrievalResult:
                  isError: {{ isError }}
                signature: "{{ signature }}"
                urlContextResult:
                  isError: {{ isError }}
                  result: "{{ result }}"
              userInput:
                contentList:
                  contents: "{{ contents }}"
                contentString: "{{ contentString }}"
        steps:
          - modelOutput:
              content:
                - audio:
                    channels: {{ channels }}
                    data: "{{ data }}"
                    mimeTypeString: "{{ mimeTypeString }}"
                    processingConfig: "{{ processingConfig }}"
                    processingType: "{{ processingType }}"
                    sampleRate: {{ sampleRate }}
                    uri: "{{ uri }}"
                  document:
                    data: "{{ data }}"
                    mimeTypeString: "{{ mimeTypeString }}"
                    processingConfig: "{{ processingConfig }}"
                    processingType: "{{ processingType }}"
                    resolution: "{{ resolution }}"
                    uri: "{{ uri }}"
                  image:
                    data: "{{ data }}"
                    mimeTypeString: "{{ mimeTypeString }}"
                    resolution: "{{ resolution }}"
                    uri: "{{ uri }}"
                  text:
                    annotations: "{{ annotations }}"
                    text: "{{ text }}"
                  video:
                    data: "{{ data }}"
                    mimeTypeString: "{{ mimeTypeString }}"
                    name: "{{ name }}"
                    processingConfig: "{{ processingConfig }}"
                    processingType: "{{ processingType }}"
                    resolution: "{{ resolution }}"
                    uri: "{{ uri }}"
              error:
                code: {{ code }}
                details: "{{ details }}"
                message: "{{ message }}"
            thought:
              signature: "{{ signature }}"
              summary:
                - audio:
                    channels: {{ channels }}
                    data: "{{ data }}"
                    mimeTypeString: "{{ mimeTypeString }}"
                    processingConfig: "{{ processingConfig }}"
                    processingType: "{{ processingType }}"
                    sampleRate: {{ sampleRate }}
                    uri: "{{ uri }}"
                  document:
                    data: "{{ data }}"
                    mimeTypeString: "{{ mimeTypeString }}"
                    processingConfig: "{{ processingConfig }}"
                    processingType: "{{ processingType }}"
                    resolution: "{{ resolution }}"
                    uri: "{{ uri }}"
                  image:
                    data: "{{ data }}"
                    mimeTypeString: "{{ mimeTypeString }}"
                    resolution: "{{ resolution }}"
                    uri: "{{ uri }}"
                  text:
                    annotations: "{{ annotations }}"
                    text: "{{ text }}"
                  video:
                    data: "{{ data }}"
                    mimeTypeString: "{{ mimeTypeString }}"
                    name: "{{ name }}"
                    processingConfig: "{{ processingConfig }}"
                    processingType: "{{ processingType }}"
                    resolution: "{{ resolution }}"
                    uri: "{{ uri }}"
            toolCall:
              codeExecutionCall:
                arguments:
                  code: "{{ code }}"
                  language: "{{ language }}"
              fileSearchCall: "{{ fileSearchCall }}"
              functionCall:
                arguments:
                  fields: "{{ fields }}"
                name: "{{ name }}"
              googleMapsCall:
                arguments:
                  queries: "{{ queries }}"
              googleSearchCall:
                arguments:
                  queries: "{{ queries }}"
                searchType: "{{ searchType }}"
              id: "{{ id }}"
              processingCall: "{{ processingCall }}"
              retrievalCall:
                arguments:
                  queries: "{{ queries }}"
                retrievalType: "{{ retrievalType }}"
              signature: "{{ signature }}"
              urlContextCall:
                arguments:
                  urls: "{{ urls }}"
            toolResult:
              callId: "{{ callId }}"
              codeExecutionResult:
                content:
                  contents: "{{ contents }}"
                isError: {{ isError }}
                result: "{{ result }}"
              fileSearchResult: "{{ fileSearchResult }}"
              functionResult:
                isError: {{ isError }}
                name: "{{ name }}"
                result:
                  boolValue: {{ boolValue }}
                  contentValue: "{{ contentValue }}"
                  listValue: "{{ listValue }}"
                  nullValue: "{{ nullValue }}"
                  numberValue: {{ numberValue }}
                  stringValue: "{{ stringValue }}"
                  structValue: "{{ structValue }}"
              googleMapsResult:
                result:
                  - places: "{{ places }}"
                    widgetContextToken: "{{ widgetContextToken }}"
              googleSearchResult:
                isError: {{ isError }}
                result:
                  - searchSuggestions: "{{ searchSuggestions }}"
              processingResult: "{{ processingResult }}"
              retrievalResult:
                isError: {{ isError }}
              signature: "{{ signature }}"
              urlContextResult:
                isError: {{ isError }}
                result:
                  - status: "{{ status }}"
                    url: "{{ url }}"
            userInput:
              contentList:
                contents:
                  - audio:
                      channels: {{ channels }}
                      data: "{{ data }}"
                      mimeTypeString: "{{ mimeTypeString }}"
                      processingConfig: "{{ processingConfig }}"
                      processingType: "{{ processingType }}"
                      sampleRate: {{ sampleRate }}
                      uri: "{{ uri }}"
                    document:
                      data: "{{ data }}"
                      mimeTypeString: "{{ mimeTypeString }}"
                      processingConfig: "{{ processingConfig }}"
                      processingType: "{{ processingType }}"
                      resolution: "{{ resolution }}"
                      uri: "{{ uri }}"
                    image:
                      data: "{{ data }}"
                      mimeTypeString: "{{ mimeTypeString }}"
                      resolution: "{{ resolution }}"
                      uri: "{{ uri }}"
                    text:
                      annotations: "{{ annotations }}"
                      text: "{{ text }}"
                    video:
                      data: "{{ data }}"
                      mimeTypeString: "{{ mimeTypeString }}"
                      name: "{{ name }}"
                      processingConfig: "{{ processingConfig }}"
                      processingType: "{{ processingType }}"
                      resolution: "{{ resolution }}"
                      uri: "{{ uri }}"
              contentString: "{{ contentString }}"
        stringContent: "{{ stringContent }}"
        systemInstruction: "{{ systemInstruction }}"
        tools:
          - codeExecution: "{{ codeExecution }}"
            computerUse:
              disabledSafetyPolicies:
                - "{{ disabledSafetyPolicies }}"
              enablePromptInjectionDetection: {{ enablePromptInjectionDetection }}
              environment: "{{ environment }}"
              excludedPredefinedFunctions:
                - "{{ excludedPredefinedFunctions }}"
            fileSearch:
              fileSearchStoreNames:
                - "{{ fileSearchStoreNames }}"
              metadataFilter: "{{ metadataFilter }}"
              topK: {{ topK }}
            function:
              description: "{{ description }}"
              name: "{{ name }}"
              parameters:
                boolValue: {{ boolValue }}
                contentValue:
                  audio: "{{ audio }}"
                  document: "{{ document }}"
                  image: "{{ image }}"
                  text: "{{ text }}"
                  video: "{{ video }}"
                listValue:
                  values: "{{ values }}"
                nullValue: "{{ nullValue }}"
                numberValue: {{ numberValue }}
                stringValue: "{{ stringValue }}"
                structValue:
                  fields: "{{ fields }}"
            googleMaps:
              enableWidget: {{ enableWidget }}
              latitude: {{ latitude }}
              longitude: {{ longitude }}
            googleSearch:
              searchTypes:
                - "{{ searchTypes }}"
            mcpServer:
              allowedTools:
                - mode: "{{ mode }}"
                  tools: "{{ tools }}"
              headers: "{{ headers }}"
              name: "{{ name }}"
              url: "{{ url }}"
            retrieval:
              exaAiSearchConfig:
                apiKey: "{{ apiKey }}"
                customConfig: "{{ customConfig }}"
              parallelAiSearchConfig:
                apiKey: "{{ apiKey }}"
                customConfig: "{{ customConfig }}"
              ragStoreConfig:
                ragResources:
                  - ragCorpus: "{{ ragCorpus }}"
                    ragFileIds: "{{ ragFileIds }}"
                ragRetrievalConfig:
                  filter: "{{ filter }}"
                  hybridSearch: "{{ hybridSearch }}"
                  ranking: "{{ ranking }}"
                  topK: {{ topK }}
              retrievalTypes:
                - "{{ retrievalTypes }}"
              vertexAiSearchConfig:
                datastores:
                  - "{{ datastores }}"
                engine: "{{ engine }}"
            urlContext: "{{ urlContext }}"
        updated: "{{ updated }}"
        usage:
          cachedTokensByModality:
            - modality: "{{ modality }}"
              tokens: {{ tokens }}
          groundingToolCount:
            - count: {{ count }}
              type: "{{ type }}"
          initialInputTokens: {{ initialInputTokens }}
          inputTokensByModality:
            - modality: "{{ modality }}"
              tokens: {{ tokens }}
          outputTokensByModality:
            - modality: "{{ modality }}"
              tokens: {{ tokens }}
          toolUseTokensByModality:
            - modality: "{{ modality }}"
              tokens: {{ tokens }}
          totalCachedTokens: {{ totalCachedTokens }}
          totalInputTokens: {{ totalInputTokens }}
          totalOutputTokens: {{ totalOutputTokens }}
          totalThoughtTokens: {{ totalThoughtTokens }}
          totalTokens: {{ totalTokens }}
          totalToolUseTokens: {{ totalToolUseTokens }}
    - name: store
      value: {{ store }}
      description: |
        Input only. Whether to store the response and request for later retrieval.
    - name: stream
      value: {{ stream }}
      description: |
        Input only. Whether the interaction will be streamed.
`}</CodeBlock>

</TabItem>
</Tabs>
