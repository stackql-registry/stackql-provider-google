--- 
title: voices
hide_title: false
hide_table_of_contents: false
keywords:
  - voices
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the voices resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>voices</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="voices" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.voices" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>Output only. The unique identifier of the voice. * For Google-managed custom voices (`store = true`), this is a generated ID with prefix `voice_` (for example, `voice_abc123def456`). Pass `voices/&#123;id&#125;` as the `name` when getting or deleting the voice, and pass `&#123;id&#125;` directly to `SpeechConfig.voice_config.voice` (or `SpeechConfig.voice`) during speech synthesis. * For prebuilt catalog voices (`"prebuilt"` returned when listing voices), this is the speaker name (for example, `Puck` or `Charon`). * Unset when the voice is created with `store = false`.</td>
</tr>
<tr>
    <td><CopyableCode code="accent" /></td>
    <td><code>string</code></td>
    <td>Optional. Regional accent descriptor (e.g. "American", "British").</td>
</tr>
<tr>
    <td><CopyableCode code="context" /></td>
    <td><code>string</code></td>
    <td>Optional. Optimal usage context or domain (e.g. "Conversational", "Audiobook", "News").</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Descriptive summary of vocal timbre, personality, and tone.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User-provided display name for a stored voice (`store = true`), or the catalog name for a prebuilt voice.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp at which a custom stored voice (`store = true`) or replicated voice key (`store = false`) expires. For custom stored voices (`store = true`), this expiration time is extended when the voice is used for speech synthesis or as a `base_voice` when creating another voice. Unset for prebuilt catalog voices (`"prebuilt"`), which do not expire.</td>
</tr>
<tr>
    <td><CopyableCode code="gender" /></td>
    <td><code>string</code></td>
    <td>Optional. Perceived voice gender presentation (e.g. "female", "male", "neutral").</td>
</tr>
<tr>
    <td><CopyableCode code="key" /></td>
    <td><code>string</code></td>
    <td>Output only. The client-managed voice replication key (with prefix `voicekey_`). Returned only when creating a voice with `type` `"replicated"` and `store` `false`. Pass this key to `SpeechConfig.voice_config.voice` (or `SpeechConfig.voice`) during speech synthesis.</td>
</tr>
<tr>
    <td><CopyableCode code="languageCode" /></td>
    <td><code>string</code></td>
    <td>Optional. Primary BCP-47 language tag (e.g. "en-US", "fr-FR").</td>
</tr>
<tr>
    <td><CopyableCode code="model" /></td>
    <td><code>string</code></td>
    <td>Optional. The model used to design or replicate the voice. If omitted when creating a voice, defaults to the latest supported voice design model. Returned when creating, getting, or listing custom voices (`"prompted"` and `"replicated"`); unset for `"prebuilt"` voices. Created voices can be synthesized across any supported TTS synthesis model.</td>
</tr>
<tr>
    <td><CopyableCode code="persona" /></td>
    <td><code>string</code></td>
    <td>Optional. Intended persona or character archetype (e.g. "Warm, Friendly", "Narrator").</td>
</tr>
<tr>
    <td><CopyableCode code="pitch" /></td>
    <td><code>string</code></td>
    <td>Optional. Voice pitch classification. (PITCH_UNSPECIFIED, PITCH_LOW, PITCH_MEDIUM, PITCH_HIGH)</td>
</tr>
<tr>
    <td><CopyableCode code="prompted" /></td>
    <td><code>object</code></td>
    <td>Parameters for prompted voice generation. Required when creating a voice with `type` `"prompted"`. Returned when creating, getting, or listing prompted voices. (id: GenaiVertexV1VoicePromptedVoice)</td>
</tr>
<tr>
    <td><CopyableCode code="regionCode" /></td>
    <td><code>string</code></td>
    <td>Optional. ISO 3166-1 alpha-2 or UN M.49 geographic region code (e.g. "US", "GB", "001").</td>
</tr>
<tr>
    <td><CopyableCode code="replicated" /></td>
    <td><code>object</code></td>
    <td>Input only. Parameters for replicated voice generation. Required on input when `type` is `"replicated"`. Not returned in responses. (id: GenaiVertexV1VoiceReplicatedVoice)</td>
</tr>
<tr>
    <td><CopyableCode code="sampleAudio" /></td>
    <td><code>object</code></td>
    <td>Output only. Sample audio (synthesizer prompt audio) generated for a prompted voice. Populated only when creating or getting a voice with `type` `"prompted"`; unset when listing voices and for `"replicated"` or `"prebuilt"` voices. (id: GenaiVertexV1AudioData)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Required. The type of the voice. When creating a voice, must be `"replicated"` or `"prompted"`. When listing voices, may also be `"prebuilt"`. (VOICE_TYPE_UNSPECIFIED, VOICE_TYPE_REPLICATED, VOICE_TYPE_PROMPTED, VOICE_TYPE_PREBUILT)</td>
</tr>
<tr>
    <td><CopyableCode code="usage" /></td>
    <td><code>object</code></td>
    <td>Output only. Token usage statistics for the voice creation request. Populated only in the response when creating a voice with `type` `"prompted"`; unset for `"replicated"` and when getting or listing voices. (id: GenaiVertexV1InteractionUsage)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>Output only. The unique identifier of the voice. * For Google-managed custom voices (`store = true`), this is a generated ID with prefix `voice_` (for example, `voice_abc123def456`). Pass `voices/&#123;id&#125;` as the `name` when getting or deleting the voice, and pass `&#123;id&#125;` directly to `SpeechConfig.voice_config.voice` (or `SpeechConfig.voice`) during speech synthesis. * For prebuilt catalog voices (`"prebuilt"` returned when listing voices), this is the speaker name (for example, `Puck` or `Charon`). * Unset when the voice is created with `store = false`.</td>
</tr>
<tr>
    <td><CopyableCode code="accent" /></td>
    <td><code>string</code></td>
    <td>Optional. Regional accent descriptor (e.g. "American", "British").</td>
</tr>
<tr>
    <td><CopyableCode code="context" /></td>
    <td><code>string</code></td>
    <td>Optional. Optimal usage context or domain (e.g. "Conversational", "Audiobook", "News").</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Descriptive summary of vocal timbre, personality, and tone.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User-provided display name for a stored voice (`store = true`), or the catalog name for a prebuilt voice.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp at which a custom stored voice (`store = true`) or replicated voice key (`store = false`) expires. For custom stored voices (`store = true`), this expiration time is extended when the voice is used for speech synthesis or as a `base_voice` when creating another voice. Unset for prebuilt catalog voices (`"prebuilt"`), which do not expire.</td>
</tr>
<tr>
    <td><CopyableCode code="gender" /></td>
    <td><code>string</code></td>
    <td>Optional. Perceived voice gender presentation (e.g. "female", "male", "neutral").</td>
</tr>
<tr>
    <td><CopyableCode code="key" /></td>
    <td><code>string</code></td>
    <td>Output only. The client-managed voice replication key (with prefix `voicekey_`). Returned only when creating a voice with `type` `"replicated"` and `store` `false`. Pass this key to `SpeechConfig.voice_config.voice` (or `SpeechConfig.voice`) during speech synthesis.</td>
</tr>
<tr>
    <td><CopyableCode code="languageCode" /></td>
    <td><code>string</code></td>
    <td>Optional. Primary BCP-47 language tag (e.g. "en-US", "fr-FR").</td>
</tr>
<tr>
    <td><CopyableCode code="model" /></td>
    <td><code>string</code></td>
    <td>Optional. The model used to design or replicate the voice. If omitted when creating a voice, defaults to the latest supported voice design model. Returned when creating, getting, or listing custom voices (`"prompted"` and `"replicated"`); unset for `"prebuilt"` voices. Created voices can be synthesized across any supported TTS synthesis model.</td>
</tr>
<tr>
    <td><CopyableCode code="persona" /></td>
    <td><code>string</code></td>
    <td>Optional. Intended persona or character archetype (e.g. "Warm, Friendly", "Narrator").</td>
</tr>
<tr>
    <td><CopyableCode code="pitch" /></td>
    <td><code>string</code></td>
    <td>Optional. Voice pitch classification. (PITCH_UNSPECIFIED, PITCH_LOW, PITCH_MEDIUM, PITCH_HIGH)</td>
</tr>
<tr>
    <td><CopyableCode code="prompted" /></td>
    <td><code>object</code></td>
    <td>Parameters for prompted voice generation. Required when creating a voice with `type` `"prompted"`. Returned when creating, getting, or listing prompted voices. (id: GenaiVertexV1VoicePromptedVoice)</td>
</tr>
<tr>
    <td><CopyableCode code="regionCode" /></td>
    <td><code>string</code></td>
    <td>Optional. ISO 3166-1 alpha-2 or UN M.49 geographic region code (e.g. "US", "GB", "001").</td>
</tr>
<tr>
    <td><CopyableCode code="replicated" /></td>
    <td><code>object</code></td>
    <td>Input only. Parameters for replicated voice generation. Required on input when `type` is `"replicated"`. Not returned in responses. (id: GenaiVertexV1VoiceReplicatedVoice)</td>
</tr>
<tr>
    <td><CopyableCode code="sampleAudio" /></td>
    <td><code>object</code></td>
    <td>Output only. Sample audio (synthesizer prompt audio) generated for a prompted voice. Populated only when creating or getting a voice with `type` `"prompted"`; unset when listing voices and for `"replicated"` or `"prebuilt"` voices. (id: GenaiVertexV1AudioData)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Required. The type of the voice. When creating a voice, must be `"replicated"` or `"prompted"`. When listing voices, may also be `"prebuilt"`. (VOICE_TYPE_UNSPECIFIED, VOICE_TYPE_REPLICATED, VOICE_TYPE_PROMPTED, VOICE_TYPE_PREBUILT)</td>
</tr>
<tr>
    <td><CopyableCode code="usage" /></td>
    <td><code>object</code></td>
    <td>Output only. Token usage statistics for the voice creation request. Populated only in the response when creating a voice with `type` `"prompted"`; unset for `"replicated"` and when getting or listing voices. (id: GenaiVertexV1InteractionUsage)</td>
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
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-voices_id"><code>voices_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a custom stored voice (`store = true`) by resource name. Prebuilt catalog voices (`VOICE_TYPE_PREBUILT`) can't be retrieved this way; list voices instead.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-accent"><code>accent</code></a>, <a href="#parameter-context"><code>context</code></a>, <a href="#parameter-gender"><code>gender</code></a>, <a href="#parameter-language_code"><code>language_code</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-persona"><code>persona</code></a>, <a href="#parameter-pitch"><code>pitch</code></a>, <a href="#parameter-region_code"><code>region_code</code></a>, <a href="#parameter-search"><code>search</code></a>, <a href="#parameter-type"><code>type</code></a></td>
    <td>Lists custom stored voices owned by the caller as well as prebuilt system voices from Google's voice catalog.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a custom voice from a natural-language prompt (`VOICE_TYPE_PROMPTED`) or from reference and consent audio recordings (`VOICE_TYPE_REPLICATED`).</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-voices_id"><code>voices_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a custom stored voice (`store = true`) by resource name. Prebuilt catalog voices (`"prebuilt"`) cannot be deleted.</td>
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
<tr id="parameter-voices_id">
    <td><CopyableCode code="voices_id" /></td>
    <td><code>string</code></td>
    <td> (wire: voicesId)</td>
</tr>
<tr id="parameter-accent">
    <td><CopyableCode code="accent" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-context">
    <td><CopyableCode code="context" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-gender">
    <td><CopyableCode code="gender" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-language_code">
    <td><CopyableCode code="language_code" /></td>
    <td><code>string</code></td>
    <td> (wire: languageCode)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-persona">
    <td><CopyableCode code="persona" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-pitch">
    <td><CopyableCode code="pitch" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-region_code">
    <td><CopyableCode code="region_code" /></td>
    <td><code>string</code></td>
    <td> (wire: regionCode)</td>
</tr>
<tr id="parameter-search">
    <td><CopyableCode code="search" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-type">
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets a custom stored voice (`store = true`) by resource name. Prebuilt catalog voices (`VOICE_TYPE_PREBUILT`) can't be retrieved this way; list voices instead.

```sql
SELECT
id,
accent,
context,
description,
displayName,
expireTime,
gender,
key,
languageCode,
model,
persona,
pitch,
prompted,
regionCode,
replicated,
sampleAudio,
type,
usage
FROM google.aiplatform.voices
WHERE locations_id = '{{ locations_id }}' -- required
AND voices_id = '{{ voices_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists custom stored voices owned by the caller as well as prebuilt system voices from Google's voice catalog.

```sql
SELECT
id,
accent,
context,
description,
displayName,
expireTime,
gender,
key,
languageCode,
model,
persona,
pitch,
prompted,
regionCode,
replicated,
sampleAudio,
type,
usage
FROM google.aiplatform.voices
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND accent = '{{ accent }}'
AND context = '{{ context }}'
AND gender = '{{ gender }}'
AND language_code = '{{ language_code }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND persona = '{{ persona }}'
AND pitch = '{{ pitch }}'
AND region_code = '{{ region_code }}'
AND search = '{{ search }}'
AND type = '{{ type }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a custom voice from a natural-language prompt (`VOICE_TYPE_PROMPTED`) or from reference and consent audio recordings (`VOICE_TYPE_REPLICATED`).

```sql
INSERT INTO google.aiplatform.voices (
data__store,
data__voice,
locations_id,
projectsId
)
SELECT 
{{ store }},
'{{ voice }}',
'{{ locations_id }}',
'{{ projectsId }}'
RETURNING
id,
accent,
context,
description,
displayName,
expireTime,
gender,
key,
languageCode,
model,
persona,
pitch,
prompted,
regionCode,
replicated,
sampleAudio,
type,
usage
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: voices
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the voices resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the voices resource.
    - name: store
      value: {{ store }}
      description: |
        Optional. Whether the created voice is persisted and managed by Google. * When \`true\`, Google stores the voice and returns \`Voice.id\` (for example, \`voice_abc123def456\`), which you can get, list, and delete, and reference by ID in synthesis requests. Stored voices expire after 1 year of inactivity; using a stored voice in speech synthesis or as a \`base_voice\` when creating another voice extends its \`expire_time\`. Projects are subject to a maximum active stored voice quota; exceeding the quota returns \`RESOURCE_EXHAUSTED\`. * When \`false\` (default), the voice is not stored by Google and \`Voice.key\` (for example, \`voicekey_...\`) is returned for client-side storage and synthesis. Optional discovery metadata fields on \`voice\` are not persisted or returned when \`store\` is \`false\`. * Required to be \`true\` when \`voice.type\` is \`"prompted"\` (otherwise fails with \`INVALID_ARGUMENT\`).
    - name: voice
      description: |
        Required. The voice to create. \`voice.model\` is optional; if omitted, the service selects the default voice creation model. Output-only fields on \`Voice\` (\`id\`, \`key\`, \`expire_time\`, \`usage\`) are ignored if set.
      value:
        accent: "{{ accent }}"
        context: "{{ context }}"
        description: "{{ description }}"
        displayName: "{{ displayName }}"
        expireTime: "{{ expireTime }}"
        gender: "{{ gender }}"
        id: "{{ id }}"
        key: "{{ key }}"
        languageCode: "{{ languageCode }}"
        model: "{{ model }}"
        persona: "{{ persona }}"
        pitch: "{{ pitch }}"
        prompted:
          baseVoice: "{{ baseVoice }}"
          input: "{{ input }}"
        regionCode: "{{ regionCode }}"
        replicated:
          consentAudio:
            data: "{{ data }}"
            mimeType: "{{ mimeType }}"
          sourceAudio:
            data: "{{ data }}"
            mimeType: "{{ mimeType }}"
        sampleAudio:
          data: "{{ data }}"
          mimeType: "{{ mimeType }}"
        type: "{{ type }}"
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

Deletes a custom stored voice (`store = true`) by resource name. Prebuilt catalog voices (`"prebuilt"`) cannot be deleted.

```sql
DELETE FROM google.aiplatform.voices
WHERE locations_id = '{{ locations_id }}' --required
AND voices_id = '{{ voices_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
