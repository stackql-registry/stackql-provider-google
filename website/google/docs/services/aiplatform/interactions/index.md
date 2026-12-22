--- 
title: interactions
hide_title: false
hide_table_of_contents: false
keywords:
  - interactions
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the interactions resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>interactions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="interactions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.interactions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

`SELECT` not supported for this resource, use `SHOW METHODS` to view available operations for the resource.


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
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates an interaction.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-interactions_id"><code>interactions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes an interaction.</td>
</tr>
<tr>
    <td><a href="#cancel"><CopyableCode code="cancel" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-interactionsId"><code>interactionsId</code></a></td>
    <td></td>
    <td>Cancels an interaction.</td>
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
<tr id="parameter-interactionsId">
    <td><CopyableCode code="interactionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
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
</tbody>
</table>

## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates an interaction.

```sql
INSERT INTO google.aiplatform.interactions (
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
id,
agentInteraction,
content,
continuationToken,
created,
envId,
environmentId,
errors,
labels,
modelInteraction,
previousInteractionId,
responseFormatList,
responseFormatSingleton,
safetySettings,
serviceTier,
status,
stepList,
steps,
stringContent,
systemInstruction,
tools,
updated,
usage
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: interactions
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the interactions resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the interactions resource.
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


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes an interaction.

```sql
DELETE FROM google.aiplatform.interactions
WHERE locations_id = '{{ locations_id }}' --required
AND interactions_id = '{{ interactions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="cancel"
    values={[
        { label: 'cancel', value: 'cancel' }
    ]}
>
<TabItem value="cancel">

Cancels an interaction.

```sql
EXEC google.aiplatform.interactions.cancel 
@interactionsId='{{ interactionsId }}' --required 
;
```
</TabItem>
</Tabs>
