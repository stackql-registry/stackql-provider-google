--- 
title: locations
hide_title: false
hide_table_of_contents: false
keywords:
  - locations
  - translate
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the locations resource in the google translate service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>locations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="locations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.translate.locations" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_get"
    values={[
        { label: 'projects_locations_get', value: 'projects_locations_get' },
        { label: 'projects_locations_list', value: 'projects_locations_list' }
    ]}
>
<TabItem value="projects_locations_get">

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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The friendly name for this location, typically a nearby city name. For example, "Tokyo".</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Cross-service attributes for the location. For example &#123;"cloud.googleapis.com/region": "us-east1"&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="locationId" /></td>
    <td><code>string</code></td>
    <td>The canonical id for this location. For example: `"us-east1"`.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Service-specific metadata. For example the available capacity at the given location.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_list">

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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The friendly name for this location, typically a nearby city name. For example, "Tokyo".</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Cross-service attributes for the location. For example &#123;"cloud.googleapis.com/region": "us-east1"&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="locationId" /></td>
    <td><code>string</code></td>
    <td>The canonical id for this location. For example: `"us-east1"`.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Service-specific metadata. For example the available capacity at the given location.</td>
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
    <td><a href="#projects_locations_get"><CopyableCode code="projects_locations_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets information about a location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_list"><CopyableCode code="projects_locations_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-extra_location_types"><code>extra_location_types</code></a>, <a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists information about the supported locations for this service. This method lists locations based on the resource scope provided in the ListLocationsRequest.name field: * **Global locations**: If `name` is empty, the method lists the public locations available to all projects. * **Project-specific locations**: If `name` follows the format `projects/&#123;project&#125;`, the method lists locations visible to that specific project. This includes public, private, or other project-specific locations enabled for the project. For gRPC and client library implementations, the resource name is passed as the `name` field. For direct service calls, the resource name is incorporated into the request path based on the specific service implementation and version.</td>
</tr>
<tr>
    <td><a href="#projects_locations_adaptive_mt_translate"><CopyableCode code="projects_locations_adaptive_mt_translate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Translate text using Adaptive MT.</td>
</tr>
<tr>
    <td><a href="#projects_locations_batch_translate_document"><CopyableCode code="projects_locations_batch_translate_document" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Translates a large volume of document in asynchronous batch mode. This function provides real-time output as the inputs are being processed. If caller cancels a request, the partial results (for an input file, it's all or nothing) may still be available on the specified output location. This call returns immediately and you can use google.longrunning.Operation.name to poll the status of the call.</td>
</tr>
<tr>
    <td><a href="#projects_locations_batch_translate_text"><CopyableCode code="projects_locations_batch_translate_text" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Translates a large volume of text in asynchronous batch mode. This function provides real-time output as the inputs are being processed. If caller cancels a request, the partial results (for an input file, it's all or nothing) may still be available on the specified output location. This call returns immediately and you can use google.longrunning.Operation.name to poll the status of the call.</td>
</tr>
<tr>
    <td><a href="#projects_locations_detect_language"><CopyableCode code="projects_locations_detect_language" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Detects the language of text within a request.</td>
</tr>
<tr>
    <td><a href="#projects_locations_refine_text"><CopyableCode code="projects_locations_refine_text" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Refines the input translated text to improve the quality.</td>
</tr>
<tr>
    <td><a href="#projects_locations_romanize_text"><CopyableCode code="projects_locations_romanize_text" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Romanize input text written in non-Latin scripts to Latin text.</td>
</tr>
<tr>
    <td><a href="#projects_locations_translate_document"><CopyableCode code="projects_locations_translate_document" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Translates documents in synchronous mode.</td>
</tr>
<tr>
    <td><a href="#projects_locations_translate_text"><CopyableCode code="projects_locations_translate_text" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Translates input text and returns translated text.</td>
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
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-extra_location_types">
    <td><CopyableCode code="extra_location_types" /></td>
    <td><code>string</code></td>
    <td> (wire: extraLocationTypes)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_get"
    values={[
        { label: 'projects_locations_get', value: 'projects_locations_get' },
        { label: 'projects_locations_list', value: 'projects_locations_list' }
    ]}
>
<TabItem value="projects_locations_get">

Gets information about a location.

```sql
SELECT
name,
displayName,
labels,
locationId,
metadata
FROM google.translate.locations
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_list">

Lists information about the supported locations for this service. This method lists locations based on the resource scope provided in the ListLocationsRequest.name field: * **Global locations**: If `name` is empty, the method lists the public locations available to all projects. * **Project-specific locations**: If `name` follows the format `projects/&#123;project&#125;`, the method lists locations visible to that specific project. This includes public, private, or other project-specific locations enabled for the project. For gRPC and client library implementations, the resource name is passed as the `name` field. For direct service calls, the resource name is incorporated into the request path based on the specific service implementation and version.

```sql
SELECT
name,
displayName,
labels,
locationId,
metadata
FROM google.translate.locations
WHERE projectsId = '{{ projectsId }}' -- required
AND extra_location_types = '{{ extra_location_types }}'
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_adaptive_mt_translate"
    values={[
        { label: 'projects_locations_adaptive_mt_translate', value: 'projects_locations_adaptive_mt_translate' },
        { label: 'projects_locations_batch_translate_document', value: 'projects_locations_batch_translate_document' },
        { label: 'projects_locations_batch_translate_text', value: 'projects_locations_batch_translate_text' },
        { label: 'projects_locations_detect_language', value: 'projects_locations_detect_language' },
        { label: 'projects_locations_refine_text', value: 'projects_locations_refine_text' },
        { label: 'projects_locations_romanize_text', value: 'projects_locations_romanize_text' },
        { label: 'projects_locations_translate_document', value: 'projects_locations_translate_document' },
        { label: 'projects_locations_translate_text', value: 'projects_locations_translate_text' }
    ]}
>
<TabItem value="projects_locations_adaptive_mt_translate">

Translate text using Adaptive MT.

```sql
EXEC google.translate.locations.projects_locations_adaptive_mt_translate 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"content": "{{ content }}", 
"dataset": "{{ dataset }}", 
"glossaryConfig": "{{ glossaryConfig }}", 
"mimeType": "{{ mimeType }}", 
"referenceSentenceConfig": "{{ referenceSentenceConfig }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_batch_translate_document">

Translates a large volume of document in asynchronous batch mode. This function provides real-time output as the inputs are being processed. If caller cancels a request, the partial results (for an input file, it's all or nothing) may still be available on the specified output location. This call returns immediately and you can use google.longrunning.Operation.name to poll the status of the call.

```sql
EXEC google.translate.locations.projects_locations_batch_translate_document 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"customizedAttribution": "{{ customizedAttribution }}", 
"enableRotationCorrection": {{ enableRotationCorrection }}, 
"enableShadowRemovalNativePdf": {{ enableShadowRemovalNativePdf }}, 
"formatConversions": "{{ formatConversions }}", 
"glossaries": "{{ glossaries }}", 
"inputConfigs": "{{ inputConfigs }}", 
"models": "{{ models }}", 
"outputConfig": "{{ outputConfig }}", 
"pdfNativeOnly": {{ pdfNativeOnly }}, 
"sourceLanguageCode": "{{ sourceLanguageCode }}", 
"targetLanguageCodes": "{{ targetLanguageCodes }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_batch_translate_text">

Translates a large volume of text in asynchronous batch mode. This function provides real-time output as the inputs are being processed. If caller cancels a request, the partial results (for an input file, it's all or nothing) may still be available on the specified output location. This call returns immediately and you can use google.longrunning.Operation.name to poll the status of the call.

```sql
EXEC google.translate.locations.projects_locations_batch_translate_text 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"glossaries": "{{ glossaries }}", 
"inputConfigs": "{{ inputConfigs }}", 
"labels": "{{ labels }}", 
"models": "{{ models }}", 
"outputConfig": "{{ outputConfig }}", 
"sourceLanguageCode": "{{ sourceLanguageCode }}", 
"targetLanguageCodes": "{{ targetLanguageCodes }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_detect_language">

Detects the language of text within a request.

```sql
EXEC google.translate.locations.projects_locations_detect_language 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"content": "{{ content }}", 
"documentInputConfig": "{{ documentInputConfig }}", 
"labels": "{{ labels }}", 
"mimeType": "{{ mimeType }}", 
"model": "{{ model }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_refine_text">

Refines the input translated text to improve the quality.

```sql
EXEC google.translate.locations.projects_locations_refine_text 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"refinementEntries": "{{ refinementEntries }}", 
"sourceLanguageCode": "{{ sourceLanguageCode }}", 
"targetLanguageCode": "{{ targetLanguageCode }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_romanize_text">

Romanize input text written in non-Latin scripts to Latin text.

```sql
EXEC google.translate.locations.projects_locations_romanize_text 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"contents": "{{ contents }}", 
"sourceLanguageCode": "{{ sourceLanguageCode }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_translate_document">

Translates documents in synchronous mode.

```sql
EXEC google.translate.locations.projects_locations_translate_document 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"customizedAttribution": "{{ customizedAttribution }}", 
"documentInputConfig": "{{ documentInputConfig }}", 
"documentOutputConfig": "{{ documentOutputConfig }}", 
"enableRotationCorrection": {{ enableRotationCorrection }}, 
"enableShadowRemovalNativePdf": {{ enableShadowRemovalNativePdf }}, 
"glossaryConfig": "{{ glossaryConfig }}", 
"isTranslateNativePdfOnly": {{ isTranslateNativePdfOnly }}, 
"labels": "{{ labels }}", 
"model": "{{ model }}", 
"sourceLanguageCode": "{{ sourceLanguageCode }}", 
"targetLanguageCode": "{{ targetLanguageCode }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_translate_text">

Translates input text and returns translated text.

```sql
EXEC google.translate.locations.projects_locations_translate_text 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"contents": "{{ contents }}", 
"glossaryConfig": "{{ glossaryConfig }}", 
"labels": "{{ labels }}", 
"mimeType": "{{ mimeType }}", 
"model": "{{ model }}", 
"sourceLanguageCode": "{{ sourceLanguageCode }}", 
"targetLanguageCode": "{{ targetLanguageCode }}", 
"transliterationConfig": "{{ transliterationConfig }}"
}'
;
```
</TabItem>
</Tabs>
