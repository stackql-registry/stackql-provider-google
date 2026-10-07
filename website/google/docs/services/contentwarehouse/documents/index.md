--- 
title: documents
hide_title: false
hide_table_of_contents: false
keywords:
  - documents
  - contentwarehouse
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: Query, deploy and manage google resources using SQL
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>documents</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="documents" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.contentwarehouse.documents" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' }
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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The resource name of the document. Format: projects/&#123;project_number&#125;/locations/&#123;location&#125;/documents/&#123;document_id&#125;. The name is ignored when creating a document.</td>
</tr>
<tr>
    <td><CopyableCode code="cloudAiDocument" /></td>
    <td><code>object</code></td>
    <td>Document AI format to save the structured content, including OCR. (id: GoogleCloudDocumentaiV1Document)</td>
</tr>
<tr>
    <td><CopyableCode code="contentCategory" /></td>
    <td><code>string</code></td>
    <td>Indicates the category (image, audio, video etc.) of the original content. (CONTENT_CATEGORY_UNSPECIFIED, CONTENT_CATEGORY_IMAGE, CONTENT_CATEGORY_AUDIO, CONTENT_CATEGORY_VIDEO)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the document is created.</td>
</tr>
<tr>
    <td><CopyableCode code="creator" /></td>
    <td><code>string</code></td>
    <td>The user who creates the document.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Display name of the document given by the user. This name will be displayed in the UI. Customer can populate this field with the name of the document. This differs from the 'title' field as 'title' is optional and stores the top heading in the document.</td>
</tr>
<tr>
    <td><CopyableCode code="displayUri" /></td>
    <td><code>string</code></td>
    <td>Uri to display the document, for example, in the UI.</td>
</tr>
<tr>
    <td><CopyableCode code="dispositionTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. If linked to a Collection with RetentionPolicy, the date when the document becomes mutable.</td>
</tr>
<tr>
    <td><CopyableCode code="documentSchemaName" /></td>
    <td><code>string</code></td>
    <td>The Document schema name. Format: projects/&#123;project_number&#125;/locations/&#123;location&#125;/documentSchemas/&#123;document_schema_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="inlineRawDocument" /></td>
    <td><code>string (byte)</code></td>
    <td>Raw document content.</td>
</tr>
<tr>
    <td><CopyableCode code="legalHold" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates if the document has a legal hold on it.</td>
</tr>
<tr>
    <td><CopyableCode code="plainText" /></td>
    <td><code>string</code></td>
    <td>Other document format, such as PPTX, XLXS</td>
</tr>
<tr>
    <td><CopyableCode code="properties" /></td>
    <td><code>array</code></td>
    <td>List of values that are user supplied metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="rawDocumentFileType" /></td>
    <td><code>string</code></td>
    <td>This is used when DocAI was not used to load the document and parsing/ extracting is needed for the inline_raw_document. For example, if inline_raw_document is the byte representation of a PDF file, then this should be set to: RAW_DOCUMENT_FILE_TYPE_PDF. (RAW_DOCUMENT_FILE_TYPE_UNSPECIFIED, RAW_DOCUMENT_FILE_TYPE_PDF, RAW_DOCUMENT_FILE_TYPE_DOCX, RAW_DOCUMENT_FILE_TYPE_XLSX, RAW_DOCUMENT_FILE_TYPE_PPTX, RAW_DOCUMENT_FILE_TYPE_TEXT, RAW_DOCUMENT_FILE_TYPE_TIFF)</td>
</tr>
<tr>
    <td><CopyableCode code="rawDocumentPath" /></td>
    <td><code>string</code></td>
    <td>Raw document file in Cloud Storage path.</td>
</tr>
<tr>
    <td><CopyableCode code="referenceId" /></td>
    <td><code>string</code></td>
    <td>The reference ID set by customers. Must be unique per project and location.</td>
</tr>
<tr>
    <td><CopyableCode code="textExtractionDisabled" /></td>
    <td><code>boolean</code></td>
    <td>If true, text extraction will not be performed.</td>
</tr>
<tr>
    <td><CopyableCode code="textExtractionEnabled" /></td>
    <td><code>boolean</code></td>
    <td>If true, text extraction will be performed.</td>
</tr>
<tr>
    <td><CopyableCode code="title" /></td>
    <td><code>string</code></td>
    <td>Title that describes the document. This can be the top heading or text that describes the document.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the document is last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="updater" /></td>
    <td><code>string</code></td>
    <td>The user who lastly updates the document.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-documents_id"><code>documents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a document. Returns NOT_FOUND if the document does not exist.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a document.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-documents_id"><code>documents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates a document. Returns INVALID_ARGUMENT if the name of the document is non-empty and does not equal the existing name.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-documents_id"><code>documents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a document. Returns NOT_FOUND if the document does not exist.</td>
</tr>
<tr>
    <td><a href="#linked_sources"><CopyableCode code="linked_sources" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-documentsId"><code>documentsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Return all source document-links from the document.</td>
</tr>
<tr>
    <td><a href="#linked_targets"><CopyableCode code="linked_targets" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-documentsId"><code>documentsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Return all target document-links from the document.</td>
</tr>
<tr>
    <td><a href="#lock"><CopyableCode code="lock" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-documentsId"><code>documentsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Lock the document so the document cannot be updated by other users.</td>
</tr>
<tr>
    <td><a href="#search"><CopyableCode code="search" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Searches for documents using provided SearchDocumentsRequest. This call only returns documents that the caller has permission to search against.</td>
</tr>
<tr>
    <td><a href="#set_acl"><CopyableCode code="set_acl" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-documentsId"><code>documentsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Sets the access control policy for a resource. Replaces any existing policy.</td>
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
<tr id="parameter-documentsId">
    <td><CopyableCode code="documentsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-documents_id">
    <td><CopyableCode code="documents_id" /></td>
    <td><code>string</code></td>
    <td> (wire: documentsId)</td>
</tr>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="get">

Gets a document. Returns NOT_FOUND if the document does not exist.

```sql
SELECT
name,
cloudAiDocument,
contentCategory,
createTime,
creator,
displayName,
displayUri,
dispositionTime,
documentSchemaName,
inlineRawDocument,
legalHold,
plainText,
properties,
rawDocumentFileType,
rawDocumentPath,
referenceId,
textExtractionDisabled,
textExtractionEnabled,
title,
updateTime,
updater
FROM google.contentwarehouse.documents
WHERE locations_id = '{{ locations_id }}' -- required
AND documents_id = '{{ documents_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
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

Creates a document.

```sql
INSERT INTO google.contentwarehouse.documents (
data__cloudAiDocumentOption,
data__createMask,
data__document,
data__policy,
data__requestMetadata,
locations_id,
projectsId
)
SELECT 
'{{ cloudAiDocumentOption }}',
'{{ createMask }}',
'{{ document }}',
'{{ policy }}',
'{{ requestMetadata }}',
'{{ locations_id }}',
'{{ projectsId }}'
RETURNING
document,
longRunningOperations,
metadata,
ruleEngineOutput
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: documents
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the documents resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the documents resource.
    - name: cloudAiDocumentOption
      description: |
        Request Option for processing Cloud AI Document in Document Warehouse. This field offers limited support for mapping entities from Cloud AI Document to Warehouse Document. Please consult with product team before using this field and other available options.
      value:
        customizedEntitiesPropertiesConversions: "{{ customizedEntitiesPropertiesConversions }}"
        enableEntitiesConversions: {{ enableEntitiesConversions }}
    - name: createMask
      value: "{{ createMask }}"
      description: |
        Field mask for creating Document fields. If mask path is empty, it means all fields are masked. For the \`FieldMask\` definition, see https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#fieldmask.
    - name: document
      description: |
        Required. The document to create.
      value:
        cloudAiDocument:
          chunkedDocument:
            chunks:
              - chunkId: "{{ chunkId }}"
                content: "{{ content }}"
                pageFooters: "{{ pageFooters }}"
                pageHeaders: "{{ pageHeaders }}"
                pageSpan:
                  pageEnd: {{ pageEnd }}
                  pageStart: {{ pageStart }}
                sourceBlockIds: "{{ sourceBlockIds }}"
          content: "{{ content }}"
          documentLayout:
            blocks:
              - blockId: "{{ blockId }}"
                listBlock:
                  listEntries: "{{ listEntries }}"
                  type: "{{ type }}"
                pageSpan:
                  pageEnd: {{ pageEnd }}
                  pageStart: {{ pageStart }}
                tableBlock:
                  bodyRows: "{{ bodyRows }}"
                  caption: "{{ caption }}"
                  headerRows: "{{ headerRows }}"
                textBlock:
                  blocks: "{{ blocks }}"
                  text: "{{ text }}"
                  type: "{{ type }}"
          entities:
            - confidence: {{ confidence }}
              id: "{{ id }}"
              mentionId: "{{ mentionId }}"
              mentionText: "{{ mentionText }}"
              normalizedValue:
                addressValue:
                  addressLines: "{{ addressLines }}"
                  administrativeArea: "{{ administrativeArea }}"
                  languageCode: "{{ languageCode }}"
                  locality: "{{ locality }}"
                  organization: "{{ organization }}"
                  postalCode: "{{ postalCode }}"
                  recipients: "{{ recipients }}"
                  regionCode: "{{ regionCode }}"
                  revision: {{ revision }}
                  sortingCode: "{{ sortingCode }}"
                  sublocality: "{{ sublocality }}"
                booleanValue: {{ booleanValue }}
                dateValue:
                  day: {{ day }}
                  month: {{ month }}
                  year: {{ year }}
                datetimeValue:
                  day: {{ day }}
                  hours: {{ hours }}
                  minutes: {{ minutes }}
                  month: {{ month }}
                  nanos: {{ nanos }}
                  seconds: {{ seconds }}
                  timeZone: "{{ timeZone }}"
                  utcOffset: "{{ utcOffset }}"
                  year: {{ year }}
                floatValue: {{ floatValue }}
                integerValue: {{ integerValue }}
                moneyValue:
                  currencyCode: "{{ currencyCode }}"
                  nanos: {{ nanos }}
                  units: "{{ units }}"
                text: "{{ text }}"
              pageAnchor:
                pageRefs:
                  - boundingPoly:
                      normalizedVertices: "{{ normalizedVertices }}"
                      vertices: "{{ vertices }}"
                    confidence: {{ confidence }}
                    layoutId: "{{ layoutId }}"
                    layoutType: "{{ layoutType }}"
                    page: "{{ page }}"
              properties: "{{ properties }}"
              provenance:
                id: {{ id }}
                parents:
                  - id: {{ id }}
                    index: {{ index }}
                    revision: {{ revision }}
                revision: {{ revision }}
                type: "{{ type }}"
              redacted: {{ redacted }}
              textAnchor:
                content: "{{ content }}"
                textSegments:
                  - endIndex: "{{ endIndex }}"
                    startIndex: "{{ startIndex }}"
              type: "{{ type }}"
          entityRelations:
            - objectId: "{{ objectId }}"
              relation: "{{ relation }}"
              subjectId: "{{ subjectId }}"
          error:
            code: {{ code }}
            details: "{{ details }}"
            message: "{{ message }}"
          mimeType: "{{ mimeType }}"
          pages:
            - blocks: "{{ blocks }}"
              detectedBarcodes: "{{ detectedBarcodes }}"
              detectedLanguages: "{{ detectedLanguages }}"
              dimension:
                height: {{ height }}
                unit: "{{ unit }}"
                width: {{ width }}
              formFields: "{{ formFields }}"
              image:
                content: "{{ content }}"
                height: {{ height }}
                mimeType: "{{ mimeType }}"
                width: {{ width }}
              imageQualityScores:
                detectedDefects:
                  - confidence: {{ confidence }}
                    type: "{{ type }}"
                qualityScore: {{ qualityScore }}
              layout:
                boundingPoly:
                  normalizedVertices: "{{ normalizedVertices }}"
                  vertices: "{{ vertices }}"
                confidence: {{ confidence }}
                orientation: "{{ orientation }}"
                textAnchor:
                  content: "{{ content }}"
                  textSegments: "{{ textSegments }}"
              lines: "{{ lines }}"
              pageNumber: {{ pageNumber }}
              paragraphs: "{{ paragraphs }}"
              provenance:
                id: {{ id }}
                parents:
                  - id: {{ id }}
                    index: {{ index }}
                    revision: {{ revision }}
                revision: {{ revision }}
                type: "{{ type }}"
              symbols: "{{ symbols }}"
              tables: "{{ tables }}"
              tokens: "{{ tokens }}"
              transforms: "{{ transforms }}"
              visualElements: "{{ visualElements }}"
          revisions:
            - agent: "{{ agent }}"
              createTime: "{{ createTime }}"
              humanReview:
                state: "{{ state }}"
                stateMessage: "{{ stateMessage }}"
              id: "{{ id }}"
              parent: "{{ parent }}"
              parentIds: "{{ parentIds }}"
              processor: "{{ processor }}"
          shardInfo:
            shardCount: "{{ shardCount }}"
            shardIndex: "{{ shardIndex }}"
            textOffset: "{{ textOffset }}"
          text: "{{ text }}"
          textChanges:
            - changedText: "{{ changedText }}"
              provenance: "{{ provenance }}"
              textAnchor:
                content: "{{ content }}"
                textSegments:
                  - endIndex: "{{ endIndex }}"
                    startIndex: "{{ startIndex }}"
          textStyles:
            - backgroundColor:
                alpha: {{ alpha }}
                blue: {{ blue }}
                green: {{ green }}
                red: {{ red }}
              color:
                alpha: {{ alpha }}
                blue: {{ blue }}
                green: {{ green }}
                red: {{ red }}
              fontFamily: "{{ fontFamily }}"
              fontSize:
                size: {{ size }}
                unit: "{{ unit }}"
              fontWeight: "{{ fontWeight }}"
              textAnchor:
                content: "{{ content }}"
                textSegments:
                  - endIndex: "{{ endIndex }}"
                    startIndex: "{{ startIndex }}"
              textDecoration: "{{ textDecoration }}"
              textStyle: "{{ textStyle }}"
          uri: "{{ uri }}"
        contentCategory: "{{ contentCategory }}"
        createTime: "{{ createTime }}"
        creator: "{{ creator }}"
        displayName: "{{ displayName }}"
        displayUri: "{{ displayUri }}"
        dispositionTime: "{{ dispositionTime }}"
        documentSchemaName: "{{ documentSchemaName }}"
        inlineRawDocument: "{{ inlineRawDocument }}"
        legalHold: {{ legalHold }}
        name: "{{ name }}"
        plainText: "{{ plainText }}"
        properties:
          - dateTimeValues:
              values:
                - day: {{ day }}
                  hours: {{ hours }}
                  minutes: {{ minutes }}
                  month: {{ month }}
                  nanos: {{ nanos }}
                  seconds: {{ seconds }}
                  timeZone:
                    id: "{{ id }}"
                    version: "{{ version }}"
                  utcOffset: "{{ utcOffset }}"
                  year: {{ year }}
            enumValues:
              values:
                - "{{ values }}"
            floatValues:
              values:
                - {{ values }}
            integerValues:
              values:
                - {{ values }}
            mapProperty:
              fields: "{{ fields }}"
            name: "{{ name }}"
            propertyValues:
              properties:
                - dateTimeValues:
                    values: "{{ values }}"
                  enumValues:
                    values: "{{ values }}"
                  floatValues:
                    values: "{{ values }}"
                  integerValues:
                    values: "{{ values }}"
                  mapProperty:
                    fields: "{{ fields }}"
                  name: "{{ name }}"
                  propertyValues:
                    properties: "{{ properties }}"
                  textValues:
                    values: "{{ values }}"
                  timestampValues:
                    values: "{{ values }}"
            textValues:
              values:
                - "{{ values }}"
            timestampValues:
              values:
                - textValue: "{{ textValue }}"
                  timestampValue: "{{ timestampValue }}"
        rawDocumentFileType: "{{ rawDocumentFileType }}"
        rawDocumentPath: "{{ rawDocumentPath }}"
        referenceId: "{{ referenceId }}"
        textExtractionDisabled: {{ textExtractionDisabled }}
        textExtractionEnabled: {{ textExtractionEnabled }}
        title: "{{ title }}"
        updateTime: "{{ updateTime }}"
        updater: "{{ updater }}"
    - name: policy
      description: |
        Default document policy during creation. This refers to an Identity and Access (IAM) policy, which specifies access controls for the Document. Conditions defined in the policy will be ignored.
      value:
        auditConfigs:
          - auditLogConfigs: "{{ auditLogConfigs }}"
            service: "{{ service }}"
        bindings:
          - condition:
              description: "{{ description }}"
              expression: "{{ expression }}"
              location: "{{ location }}"
              title: "{{ title }}"
            members: "{{ members }}"
            role: "{{ role }}"
        etag: "{{ etag }}"
        version: {{ version }}
    - name: requestMetadata
      description: |
        The meta information collected about the end user, used to enforce access control for the service.
      value:
        userInfo:
          groupIds:
            - "{{ groupIds }}"
          id: "{{ id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates a document. Returns INVALID_ARGUMENT if the name of the document is non-empty and does not equal the existing name.

```sql
UPDATE google.contentwarehouse.documents
SET 
data__cloudAiDocumentOption = '{{ cloudAiDocumentOption }}',
data__document = '{{ document }}',
data__requestMetadata = '{{ requestMetadata }}',
data__updateOptions = '{{ updateOptions }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND documents_id = '{{ documents_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
document,
metadata,
ruleEngineOutput;
```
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

Deletes a document. Returns NOT_FOUND if the document does not exist.

```sql
DELETE FROM google.contentwarehouse.documents
WHERE locations_id = '{{ locations_id }}' --required
AND documents_id = '{{ documents_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="linked_sources"
    values={[
        { label: 'linked_sources', value: 'linked_sources' },
        { label: 'linked_targets', value: 'linked_targets' },
        { label: 'lock', value: 'lock' },
        { label: 'search', value: 'search' },
        { label: 'set_acl', value: 'set_acl' }
    ]}
>
<TabItem value="linked_sources">

Return all source document-links from the document.

```sql
EXEC google.contentwarehouse.documents.linked_sources 
@locationsId='{{ locationsId }}' --required, 
@documentsId='{{ documentsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"pageSize": {{ pageSize }}, 
"pageToken": "{{ pageToken }}", 
"requestMetadata": "{{ requestMetadata }}"
}'
;
```
</TabItem>
<TabItem value="linked_targets">

Return all target document-links from the document.

```sql
EXEC google.contentwarehouse.documents.linked_targets 
@locationsId='{{ locationsId }}' --required, 
@documentsId='{{ documentsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestMetadata": "{{ requestMetadata }}"
}'
;
```
</TabItem>
<TabItem value="lock">

Lock the document so the document cannot be updated by other users.

```sql
EXEC google.contentwarehouse.documents.lock 
@locationsId='{{ locationsId }}' --required, 
@documentsId='{{ documentsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"collectionId": "{{ collectionId }}", 
"lockingUser": "{{ lockingUser }}"
}'
;
```
</TabItem>
<TabItem value="search">

Searches for documents using provided SearchDocumentsRequest. This call only returns documents that the caller has permission to search against.

```sql
EXEC google.contentwarehouse.documents.search 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"documentQuery": "{{ documentQuery }}", 
"histogramQueries": "{{ histogramQueries }}", 
"offset": {{ offset }}, 
"orderBy": "{{ orderBy }}", 
"pageSize": {{ pageSize }}, 
"pageToken": "{{ pageToken }}", 
"qaSizeLimit": {{ qaSizeLimit }}, 
"requestMetadata": "{{ requestMetadata }}", 
"requireTotalSize": {{ requireTotalSize }}, 
"totalResultSize": "{{ totalResultSize }}"
}'
;
```
</TabItem>
<TabItem value="set_acl">

Sets the access control policy for a resource. Replaces any existing policy.

```sql
EXEC google.contentwarehouse.documents.set_acl 
@locationsId='{{ locationsId }}' --required, 
@documentsId='{{ documentsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"policy": "{{ policy }}", 
"projectOwner": {{ projectOwner }}, 
"requestMetadata": "{{ requestMetadata }}"
}'
;
```
</TabItem>
</Tabs>
