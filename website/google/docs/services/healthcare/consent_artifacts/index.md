--- 
title: consent_artifacts
hide_title: false
hide_table_of_contents: false
keywords:
  - consent_artifacts
  - healthcare
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the consent_artifacts resource in the google healthcare service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>consent_artifacts</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="consent_artifacts" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.healthcare.consent_artifacts" /></td></tr>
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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. Resource name of the Consent artifact, of the form `projects/&#123;project_id&#125;/locations/&#123;location_id&#125;/datasets/&#123;dataset_id&#125;/consentStores/&#123;consent_store_id&#125;/consentArtifacts/&#123;consent_artifact_id&#125;`. Cannot be changed after creation.</td>
</tr>
<tr>
    <td><CopyableCode code="consentContentScreenshots" /></td>
    <td><code>array</code></td>
    <td>Optional. Screenshots, PDFs, or other binary information documenting the user's consent.</td>
</tr>
<tr>
    <td><CopyableCode code="consentContentVersion" /></td>
    <td><code>string</code></td>
    <td>Optional. An string indicating the version of the consent information shown to the user.</td>
</tr>
<tr>
    <td><CopyableCode code="guardianSignature" /></td>
    <td><code>object</code></td>
    <td>Optional. A signature from a guardian. (id: Signature)</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Optional. Metadata associated with the Consent artifact. For example, the consent locale or user agent version.</td>
</tr>
<tr>
    <td><CopyableCode code="userId" /></td>
    <td><code>string</code></td>
    <td>Required. User's UUID provided by the client.</td>
</tr>
<tr>
    <td><CopyableCode code="userSignature" /></td>
    <td><code>object</code></td>
    <td>Optional. User's signature. (id: Signature)</td>
</tr>
<tr>
    <td><CopyableCode code="witnessSignature" /></td>
    <td><code>object</code></td>
    <td>Optional. A signature from a witness. (id: Signature)</td>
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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. Resource name of the Consent artifact, of the form `projects/&#123;project_id&#125;/locations/&#123;location_id&#125;/datasets/&#123;dataset_id&#125;/consentStores/&#123;consent_store_id&#125;/consentArtifacts/&#123;consent_artifact_id&#125;`. Cannot be changed after creation.</td>
</tr>
<tr>
    <td><CopyableCode code="consentContentScreenshots" /></td>
    <td><code>array</code></td>
    <td>Optional. Screenshots, PDFs, or other binary information documenting the user's consent.</td>
</tr>
<tr>
    <td><CopyableCode code="consentContentVersion" /></td>
    <td><code>string</code></td>
    <td>Optional. An string indicating the version of the consent information shown to the user.</td>
</tr>
<tr>
    <td><CopyableCode code="guardianSignature" /></td>
    <td><code>object</code></td>
    <td>Optional. A signature from a guardian. (id: Signature)</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Optional. Metadata associated with the Consent artifact. For example, the consent locale or user agent version.</td>
</tr>
<tr>
    <td><CopyableCode code="userId" /></td>
    <td><code>string</code></td>
    <td>Required. User's UUID provided by the client.</td>
</tr>
<tr>
    <td><CopyableCode code="userSignature" /></td>
    <td><code>object</code></td>
    <td>Optional. User's signature. (id: Signature)</td>
</tr>
<tr>
    <td><CopyableCode code="witnessSignature" /></td>
    <td><code>object</code></td>
    <td>Optional. A signature from a witness. (id: Signature)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-consent_stores_id"><code>consent_stores_id</code></a>, <a href="#parameter-consent_artifacts_id"><code>consent_artifacts_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the specified Consent artifact.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-consent_stores_id"><code>consent_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the Consent artifacts in the specified consent store.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-consent_stores_id"><code>consent_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a new Consent artifact in the parent consent store.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-consent_stores_id"><code>consent_stores_id</code></a>, <a href="#parameter-consent_artifacts_id"><code>consent_artifacts_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes the specified Consent artifact. Fails if the artifact is referenced by the latest revision of any Consent.</td>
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
<tr id="parameter-consent_artifacts_id">
    <td><CopyableCode code="consent_artifacts_id" /></td>
    <td><code>string</code></td>
    <td> (wire: consentArtifactsId)</td>
</tr>
<tr id="parameter-consent_stores_id">
    <td><CopyableCode code="consent_stores_id" /></td>
    <td><code>string</code></td>
    <td> (wire: consentStoresId)</td>
</tr>
<tr id="parameter-datasets_id">
    <td><CopyableCode code="datasets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: datasetsId)</td>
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
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets the specified Consent artifact.

```sql
SELECT
name,
consentContentScreenshots,
consentContentVersion,
guardianSignature,
metadata,
userId,
userSignature,
witnessSignature
FROM google.healthcare.consent_artifacts
WHERE locations_id = '{{ locations_id }}' -- required
AND datasets_id = '{{ datasets_id }}' -- required
AND consent_stores_id = '{{ consent_stores_id }}' -- required
AND consent_artifacts_id = '{{ consent_artifacts_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists the Consent artifacts in the specified consent store.

```sql
SELECT
name,
consentContentScreenshots,
consentContentVersion,
guardianSignature,
metadata,
userId,
userSignature,
witnessSignature
FROM google.healthcare.consent_artifacts
WHERE locations_id = '{{ locations_id }}' -- required
AND datasets_id = '{{ datasets_id }}' -- required
AND consent_stores_id = '{{ consent_stores_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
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

Creates a new Consent artifact in the parent consent store.

```sql
INSERT INTO google.healthcare.consent_artifacts (
data__consentContentScreenshots,
data__consentContentVersion,
data__guardianSignature,
data__metadata,
data__name,
data__userId,
data__userSignature,
data__witnessSignature,
locations_id,
datasets_id,
consent_stores_id,
projectsId
)
SELECT 
'{{ consentContentScreenshots }}',
'{{ consentContentVersion }}',
'{{ guardianSignature }}',
'{{ metadata }}',
'{{ name }}',
'{{ userId }}',
'{{ userSignature }}',
'{{ witnessSignature }}',
'{{ locations_id }}',
'{{ datasets_id }}',
'{{ consent_stores_id }}',
'{{ projectsId }}'
RETURNING
name,
consentContentScreenshots,
consentContentVersion,
guardianSignature,
metadata,
userId,
userSignature,
witnessSignature
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: consent_artifacts
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the consent_artifacts resource.
    - name: datasets_id
      value: "{{ datasets_id }}"
      description: Required parameter for the consent_artifacts resource.
    - name: consent_stores_id
      value: "{{ consent_stores_id }}"
      description: Required parameter for the consent_artifacts resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the consent_artifacts resource.
    - name: consentContentScreenshots
      description: |
        Optional. Screenshots, PDFs, or other binary information documenting the user's consent.
      value:
        - gcsUri: "{{ gcsUri }}"
          rawBytes: "{{ rawBytes }}"
    - name: consentContentVersion
      value: "{{ consentContentVersion }}"
      description: |
        Optional. An string indicating the version of the consent information shown to the user.
    - name: guardianSignature
      description: |
        Optional. A signature from a guardian.
      value:
        image:
          gcsUri: "{{ gcsUri }}"
          rawBytes: "{{ rawBytes }}"
        metadata: "{{ metadata }}"
        signatureTime: "{{ signatureTime }}"
        userId: "{{ userId }}"
    - name: metadata
      value: "{{ metadata }}"
      description: |
        Optional. Metadata associated with the Consent artifact. For example, the consent locale or user agent version.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Resource name of the Consent artifact, of the form \`projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/consentArtifacts/{consent_artifact_id}\`. Cannot be changed after creation.
    - name: userId
      value: "{{ userId }}"
      description: |
        Required. User's UUID provided by the client.
    - name: userSignature
      description: |
        Optional. User's signature.
      value:
        image:
          gcsUri: "{{ gcsUri }}"
          rawBytes: "{{ rawBytes }}"
        metadata: "{{ metadata }}"
        signatureTime: "{{ signatureTime }}"
        userId: "{{ userId }}"
    - name: witnessSignature
      description: |
        Optional. A signature from a witness.
      value:
        image:
          gcsUri: "{{ gcsUri }}"
          rawBytes: "{{ rawBytes }}"
        metadata: "{{ metadata }}"
        signatureTime: "{{ signatureTime }}"
        userId: "{{ userId }}"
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

Deletes the specified Consent artifact. Fails if the artifact is referenced by the latest revision of any Consent.

```sql
DELETE FROM google.healthcare.consent_artifacts
WHERE locations_id = '{{ locations_id }}' --required
AND datasets_id = '{{ datasets_id }}' --required
AND consent_stores_id = '{{ consent_stores_id }}' --required
AND consent_artifacts_id = '{{ consent_artifacts_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
