--- 
title: ca_pools
hide_title: false
hide_table_of_contents: false
keywords:
  - ca_pools
  - privateca
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the ca_pools resource in the google privateca service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>ca_pools</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="ca_pools" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.privateca.ca_pools" /></td></tr>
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
    <td>Identifier. The resource name for this CaPool in the format `projects/*/locations/*/caPools/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. When EncryptionSpec is provided, the Subject, SubjectAltNames, and the PEM-encoded certificate fields will be encrypted at rest. (id: EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="issuancePolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. The IssuancePolicy to control how Certificates will be issued from this CaPool. (id: IssuancePolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels with user-defined metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="publishingOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. The PublishingOptions to follow when issuing Certificates from any CertificateAuthority in this CaPool. (id: PublishingOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="tier" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The Tier of this CaPool. (TIER_UNSPECIFIED, ENTERPRISE, DEVOPS)</td>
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
    <td>Identifier. The resource name for this CaPool in the format `projects/*/locations/*/caPools/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. When EncryptionSpec is provided, the Subject, SubjectAltNames, and the PEM-encoded certificate fields will be encrypted at rest. (id: EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="issuancePolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. The IssuancePolicy to control how Certificates will be issued from this CaPool. (id: IssuancePolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels with user-defined metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="publishingOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. The PublishingOptions to follow when issuing Certificates from any CertificateAuthority in this CaPool. (id: PublishingOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="tier" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The Tier of this CaPool. (TIER_UNSPECIFIED, ENTERPRISE, DEVOPS)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-ca_pools_id"><code>ca_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns a CaPool.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists CaPools.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-ca_pool_id"><code>ca_pool_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Create a CaPool.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-ca_pools_id"><code>ca_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update a CaPool.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-ca_pools_id"><code>ca_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-ignore_dependent_resources"><code>ignore_dependent_resources</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Delete a CaPool.</td>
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
<tr id="parameter-ca_pools_id">
    <td><CopyableCode code="ca_pools_id" /></td>
    <td><code>string</code></td>
    <td> (wire: caPoolsId)</td>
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
<tr id="parameter-ca_pool_id">
    <td><CopyableCode code="ca_pool_id" /></td>
    <td><code>string</code></td>
    <td> (wire: caPoolId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-ignore_dependent_resources">
    <td><CopyableCode code="ignore_dependent_resources" /></td>
    <td><code>boolean</code></td>
    <td> (wire: ignoreDependentResources)</td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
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

Returns a CaPool.

```sql
SELECT
name,
encryptionSpec,
issuancePolicy,
labels,
publishingOptions,
tier
FROM google.privateca.ca_pools
WHERE locations_id = '{{ locations_id }}' -- required
AND ca_pools_id = '{{ ca_pools_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists CaPools.

```sql
SELECT
name,
encryptionSpec,
issuancePolicy,
labels,
publishingOptions,
tier
FROM google.privateca.ca_pools
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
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

Create a CaPool.

```sql
INSERT INTO google.privateca.ca_pools (
data__encryptionSpec,
data__issuancePolicy,
data__labels,
data__name,
data__publishingOptions,
data__tier,
locations_id,
projectsId,
ca_pool_id,
request_id
)
SELECT 
'{{ encryptionSpec }}',
'{{ issuancePolicy }}',
'{{ labels }}',
'{{ name }}',
'{{ publishingOptions }}',
'{{ tier }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ ca_pool_id }}',
'{{ request_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: ca_pools
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the ca_pools resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the ca_pools resource.
    - name: encryptionSpec
      description: |
        Optional. When EncryptionSpec is provided, the Subject, SubjectAltNames, and the PEM-encoded certificate fields will be encrypted at rest.
      value:
        cloudKmsKey: "{{ cloudKmsKey }}"
    - name: issuancePolicy
      description: |
        Optional. The IssuancePolicy to control how Certificates will be issued from this CaPool.
      value:
        allowRequesterSpecifiedNotBeforeTime: {{ allowRequesterSpecifiedNotBeforeTime }}
        allowedIssuanceModes:
          allowConfigBasedIssuance: {{ allowConfigBasedIssuance }}
          allowCsrBasedIssuance: {{ allowCsrBasedIssuance }}
        allowedKeyTypes:
          - ellipticCurve:
              signatureAlgorithm: "{{ signatureAlgorithm }}"
            rsa:
              maxModulusSize: "{{ maxModulusSize }}"
              minModulusSize: "{{ minModulusSize }}"
        backdateDuration: "{{ backdateDuration }}"
        baselineValues:
          additionalExtensions:
            - critical: {{ critical }}
              objectId:
                objectIdPath:
                  - {{ objectIdPath }}
              value: "{{ value }}"
          aiaOcspServers:
            - "{{ aiaOcspServers }}"
          caOptions:
            isCa: {{ isCa }}
            maxIssuerPathLength: {{ maxIssuerPathLength }}
          keyUsage:
            baseKeyUsage:
              certSign: {{ certSign }}
              contentCommitment: {{ contentCommitment }}
              crlSign: {{ crlSign }}
              dataEncipherment: {{ dataEncipherment }}
              decipherOnly: {{ decipherOnly }}
              digitalSignature: {{ digitalSignature }}
              encipherOnly: {{ encipherOnly }}
              keyAgreement: {{ keyAgreement }}
              keyEncipherment: {{ keyEncipherment }}
            extendedKeyUsage:
              clientAuth: {{ clientAuth }}
              codeSigning: {{ codeSigning }}
              emailProtection: {{ emailProtection }}
              ocspSigning: {{ ocspSigning }}
              serverAuth: {{ serverAuth }}
              timeStamping: {{ timeStamping }}
            unknownExtendedKeyUsages:
              - objectIdPath: "{{ objectIdPath }}"
          nameConstraints:
            critical: {{ critical }}
            excludedDnsNames:
              - "{{ excludedDnsNames }}"
            excludedEmailAddresses:
              - "{{ excludedEmailAddresses }}"
            excludedIpRanges:
              - "{{ excludedIpRanges }}"
            excludedUris:
              - "{{ excludedUris }}"
            permittedDnsNames:
              - "{{ permittedDnsNames }}"
            permittedEmailAddresses:
              - "{{ permittedEmailAddresses }}"
            permittedIpRanges:
              - "{{ permittedIpRanges }}"
            permittedUris:
              - "{{ permittedUris }}"
          policyIds:
            - objectIdPath: "{{ objectIdPath }}"
        identityConstraints:
          allowSubjectAltNamesPassthrough: {{ allowSubjectAltNamesPassthrough }}
          allowSubjectPassthrough: {{ allowSubjectPassthrough }}
          celExpression:
            description: "{{ description }}"
            expression: "{{ expression }}"
            location: "{{ location }}"
            title: "{{ title }}"
        maximumLifetime: "{{ maximumLifetime }}"
        passthroughExtensions:
          additionalExtensions:
            - objectIdPath: "{{ objectIdPath }}"
          knownExtensions:
            - "{{ knownExtensions }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels with user-defined metadata.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name for this CaPool in the format \`projects/*/locations/*/caPools/*\`.
    - name: publishingOptions
      description: |
        Optional. The PublishingOptions to follow when issuing Certificates from any CertificateAuthority in this CaPool.
      value:
        encodingFormat: "{{ encodingFormat }}"
        publishCaCert: {{ publishCaCert }}
        publishCrl: {{ publishCrl }}
    - name: tier
      value: "{{ tier }}"
      description: |
        Required. Immutable. The Tier of this CaPool.
      valid_values: ['TIER_UNSPECIFIED', 'ENTERPRISE', 'DEVOPS']
    - name: ca_pool_id
      value: "{{ ca_pool_id }}"
    - name: request_id
      value: "{{ request_id }}"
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

Update a CaPool.

```sql
UPDATE google.privateca.ca_pools
SET 
data__encryptionSpec = '{{ encryptionSpec }}',
data__issuancePolicy = '{{ issuancePolicy }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__publishingOptions = '{{ publishingOptions }}',
data__tier = '{{ tier }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND ca_pools_id = '{{ ca_pools_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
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

Delete a CaPool.

```sql
DELETE FROM google.privateca.ca_pools
WHERE locations_id = '{{ locations_id }}' --required
AND ca_pools_id = '{{ ca_pools_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND ignore_dependent_resources = '{{ ignore_dependent_resources }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
