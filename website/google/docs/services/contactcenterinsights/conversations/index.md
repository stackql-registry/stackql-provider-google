--- 
title: conversations
hide_title: false
hide_table_of_contents: false
keywords:
  - conversations
  - contactcenterinsights
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the conversations resource in the google contactcenterinsights service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>conversations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="conversations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.contactcenterinsights.conversations" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_authorized_view_sets_authorized_views_conversations_get"
    values={[
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_get', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_get' },
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_list', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_list' },
        { label: 'projects_locations_datasets_conversations_get', value: 'projects_locations_datasets_conversations_get' },
        { label: 'get', value: 'get' },
        { label: 'projects_locations_datasets_conversations_list', value: 'projects_locations_datasets_conversations_list' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_get">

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
    <td>Immutable. The resource name of the conversation. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="agentId" /></td>
    <td><code>string</code></td>
    <td>An opaque, user-specified string representing the human agent who handled the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="callMetadata" /></td>
    <td><code>object</code></td>
    <td>Call-specific metadata. (id: GoogleCloudContactcenterinsightsV1ConversationCallMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="correlationInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Info for correlating across conversations. (id: GoogleCloudContactcenterinsightsV1ConversationCorrelationInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the conversation was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataSource" /></td>
    <td><code>object</code></td>
    <td>The source of the audio and transcription for the conversation. (id: GoogleCloudContactcenterinsightsV1ConversationDataSource)</td>
</tr>
<tr>
    <td><CopyableCode code="dialogflowIntents" /></td>
    <td><code>object</code></td>
    <td>Output only. All the matched Dialogflow intents in the call. The key corresponds to a Dialogflow intent, format: projects/&#123;project&#125;/agent/&#123;agent&#125;/intents/&#123;intent&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="duration" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Output only. The duration of the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which this conversation should expire. After this time, the conversation data and any associated analyses will be deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>A map for the user to specify any custom fields. A maximum of 100 labels per conversation is allowed, with a maximum of 256 characters per entry.</td>
</tr>
<tr>
    <td><CopyableCode code="languageCode" /></td>
    <td><code>string</code></td>
    <td>A user-specified language code for the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="latestAnalysis" /></td>
    <td><code>object</code></td>
    <td>Output only. The conversation's latest analysis, if one exists. (id: GoogleCloudContactcenterinsightsV1Analysis)</td>
</tr>
<tr>
    <td><CopyableCode code="latestSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Latest summary of the conversation. (id: GoogleCloudContactcenterinsightsV1ConversationSummarizationSuggestionData)</td>
</tr>
<tr>
    <td><CopyableCode code="medium" /></td>
    <td><code>string</code></td>
    <td>Immutable. The conversation medium. (MEDIUM_UNSPECIFIED, PHONE_CALL, CHAT)</td>
</tr>
<tr>
    <td><CopyableCode code="metadataJson" /></td>
    <td><code>string</code></td>
    <td>Optional. JSON metadata encoded as a string. This field is primarily used by Insights integrations with various telephony systems and must be in one of Insight's supported formats.</td>
</tr>
<tr>
    <td><CopyableCode code="obfuscatedUserId" /></td>
    <td><code>string</code></td>
    <td>Obfuscated user ID which the customer sent to us.</td>
</tr>
<tr>
    <td><CopyableCode code="qualityMetadata" /></td>
    <td><code>object</code></td>
    <td>Conversation metadata related to quality management. (id: GoogleCloudContactcenterinsightsV1ConversationQualityMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="runtimeAnnotations" /></td>
    <td><code>array</code></td>
    <td>Output only. The annotations that were generated during the customer and agent interaction.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone isolated.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone separated.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which the conversation started.</td>
</tr>
<tr>
    <td><CopyableCode code="transcript" /></td>
    <td><code>object</code></td>
    <td>Output only. The conversation transcript. (id: GoogleCloudContactcenterinsightsV1ConversationTranscript)</td>
</tr>
<tr>
    <td><CopyableCode code="ttl" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Input only. The TTL for this resource. If specified, then this TTL will be used to calculate the expire time.</td>
</tr>
<tr>
    <td><CopyableCode code="turnCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of turns in the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time at which the conversation was updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_list">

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
    <td>Immutable. The resource name of the conversation. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="agentId" /></td>
    <td><code>string</code></td>
    <td>An opaque, user-specified string representing the human agent who handled the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="callMetadata" /></td>
    <td><code>object</code></td>
    <td>Call-specific metadata. (id: GoogleCloudContactcenterinsightsV1ConversationCallMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="correlationInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Info for correlating across conversations. (id: GoogleCloudContactcenterinsightsV1ConversationCorrelationInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the conversation was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataSource" /></td>
    <td><code>object</code></td>
    <td>The source of the audio and transcription for the conversation. (id: GoogleCloudContactcenterinsightsV1ConversationDataSource)</td>
</tr>
<tr>
    <td><CopyableCode code="dialogflowIntents" /></td>
    <td><code>object</code></td>
    <td>Output only. All the matched Dialogflow intents in the call. The key corresponds to a Dialogflow intent, format: projects/&#123;project&#125;/agent/&#123;agent&#125;/intents/&#123;intent&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="duration" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Output only. The duration of the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which this conversation should expire. After this time, the conversation data and any associated analyses will be deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>A map for the user to specify any custom fields. A maximum of 100 labels per conversation is allowed, with a maximum of 256 characters per entry.</td>
</tr>
<tr>
    <td><CopyableCode code="languageCode" /></td>
    <td><code>string</code></td>
    <td>A user-specified language code for the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="latestAnalysis" /></td>
    <td><code>object</code></td>
    <td>Output only. The conversation's latest analysis, if one exists. (id: GoogleCloudContactcenterinsightsV1Analysis)</td>
</tr>
<tr>
    <td><CopyableCode code="latestSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Latest summary of the conversation. (id: GoogleCloudContactcenterinsightsV1ConversationSummarizationSuggestionData)</td>
</tr>
<tr>
    <td><CopyableCode code="medium" /></td>
    <td><code>string</code></td>
    <td>Immutable. The conversation medium. (MEDIUM_UNSPECIFIED, PHONE_CALL, CHAT)</td>
</tr>
<tr>
    <td><CopyableCode code="metadataJson" /></td>
    <td><code>string</code></td>
    <td>Optional. JSON metadata encoded as a string. This field is primarily used by Insights integrations with various telephony systems and must be in one of Insight's supported formats.</td>
</tr>
<tr>
    <td><CopyableCode code="obfuscatedUserId" /></td>
    <td><code>string</code></td>
    <td>Obfuscated user ID which the customer sent to us.</td>
</tr>
<tr>
    <td><CopyableCode code="qualityMetadata" /></td>
    <td><code>object</code></td>
    <td>Conversation metadata related to quality management. (id: GoogleCloudContactcenterinsightsV1ConversationQualityMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="runtimeAnnotations" /></td>
    <td><code>array</code></td>
    <td>Output only. The annotations that were generated during the customer and agent interaction.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone isolated.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone separated.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which the conversation started.</td>
</tr>
<tr>
    <td><CopyableCode code="transcript" /></td>
    <td><code>object</code></td>
    <td>Output only. The conversation transcript. (id: GoogleCloudContactcenterinsightsV1ConversationTranscript)</td>
</tr>
<tr>
    <td><CopyableCode code="ttl" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Input only. The TTL for this resource. If specified, then this TTL will be used to calculate the expire time.</td>
</tr>
<tr>
    <td><CopyableCode code="turnCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of turns in the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time at which the conversation was updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_datasets_conversations_get">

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
    <td>Immutable. The resource name of the conversation. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="agentId" /></td>
    <td><code>string</code></td>
    <td>An opaque, user-specified string representing the human agent who handled the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="callMetadata" /></td>
    <td><code>object</code></td>
    <td>Call-specific metadata. (id: GoogleCloudContactcenterinsightsV1ConversationCallMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="correlationInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Info for correlating across conversations. (id: GoogleCloudContactcenterinsightsV1ConversationCorrelationInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the conversation was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataSource" /></td>
    <td><code>object</code></td>
    <td>The source of the audio and transcription for the conversation. (id: GoogleCloudContactcenterinsightsV1ConversationDataSource)</td>
</tr>
<tr>
    <td><CopyableCode code="dialogflowIntents" /></td>
    <td><code>object</code></td>
    <td>Output only. All the matched Dialogflow intents in the call. The key corresponds to a Dialogflow intent, format: projects/&#123;project&#125;/agent/&#123;agent&#125;/intents/&#123;intent&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="duration" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Output only. The duration of the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which this conversation should expire. After this time, the conversation data and any associated analyses will be deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>A map for the user to specify any custom fields. A maximum of 100 labels per conversation is allowed, with a maximum of 256 characters per entry.</td>
</tr>
<tr>
    <td><CopyableCode code="languageCode" /></td>
    <td><code>string</code></td>
    <td>A user-specified language code for the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="latestAnalysis" /></td>
    <td><code>object</code></td>
    <td>Output only. The conversation's latest analysis, if one exists. (id: GoogleCloudContactcenterinsightsV1Analysis)</td>
</tr>
<tr>
    <td><CopyableCode code="latestSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Latest summary of the conversation. (id: GoogleCloudContactcenterinsightsV1ConversationSummarizationSuggestionData)</td>
</tr>
<tr>
    <td><CopyableCode code="medium" /></td>
    <td><code>string</code></td>
    <td>Immutable. The conversation medium. (MEDIUM_UNSPECIFIED, PHONE_CALL, CHAT)</td>
</tr>
<tr>
    <td><CopyableCode code="metadataJson" /></td>
    <td><code>string</code></td>
    <td>Optional. JSON metadata encoded as a string. This field is primarily used by Insights integrations with various telephony systems and must be in one of Insight's supported formats.</td>
</tr>
<tr>
    <td><CopyableCode code="obfuscatedUserId" /></td>
    <td><code>string</code></td>
    <td>Obfuscated user ID which the customer sent to us.</td>
</tr>
<tr>
    <td><CopyableCode code="qualityMetadata" /></td>
    <td><code>object</code></td>
    <td>Conversation metadata related to quality management. (id: GoogleCloudContactcenterinsightsV1ConversationQualityMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="runtimeAnnotations" /></td>
    <td><code>array</code></td>
    <td>Output only. The annotations that were generated during the customer and agent interaction.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone isolated.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone separated.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which the conversation started.</td>
</tr>
<tr>
    <td><CopyableCode code="transcript" /></td>
    <td><code>object</code></td>
    <td>Output only. The conversation transcript. (id: GoogleCloudContactcenterinsightsV1ConversationTranscript)</td>
</tr>
<tr>
    <td><CopyableCode code="ttl" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Input only. The TTL for this resource. If specified, then this TTL will be used to calculate the expire time.</td>
</tr>
<tr>
    <td><CopyableCode code="turnCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of turns in the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time at which the conversation was updated.</td>
</tr>
</tbody>
</table>
</TabItem>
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
    <td>Immutable. The resource name of the conversation. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="agentId" /></td>
    <td><code>string</code></td>
    <td>An opaque, user-specified string representing the human agent who handled the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="callMetadata" /></td>
    <td><code>object</code></td>
    <td>Call-specific metadata. (id: GoogleCloudContactcenterinsightsV1ConversationCallMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="correlationInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Info for correlating across conversations. (id: GoogleCloudContactcenterinsightsV1ConversationCorrelationInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the conversation was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataSource" /></td>
    <td><code>object</code></td>
    <td>The source of the audio and transcription for the conversation. (id: GoogleCloudContactcenterinsightsV1ConversationDataSource)</td>
</tr>
<tr>
    <td><CopyableCode code="dialogflowIntents" /></td>
    <td><code>object</code></td>
    <td>Output only. All the matched Dialogflow intents in the call. The key corresponds to a Dialogflow intent, format: projects/&#123;project&#125;/agent/&#123;agent&#125;/intents/&#123;intent&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="duration" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Output only. The duration of the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which this conversation should expire. After this time, the conversation data and any associated analyses will be deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>A map for the user to specify any custom fields. A maximum of 100 labels per conversation is allowed, with a maximum of 256 characters per entry.</td>
</tr>
<tr>
    <td><CopyableCode code="languageCode" /></td>
    <td><code>string</code></td>
    <td>A user-specified language code for the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="latestAnalysis" /></td>
    <td><code>object</code></td>
    <td>Output only. The conversation's latest analysis, if one exists. (id: GoogleCloudContactcenterinsightsV1Analysis)</td>
</tr>
<tr>
    <td><CopyableCode code="latestSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Latest summary of the conversation. (id: GoogleCloudContactcenterinsightsV1ConversationSummarizationSuggestionData)</td>
</tr>
<tr>
    <td><CopyableCode code="medium" /></td>
    <td><code>string</code></td>
    <td>Immutable. The conversation medium. (MEDIUM_UNSPECIFIED, PHONE_CALL, CHAT)</td>
</tr>
<tr>
    <td><CopyableCode code="metadataJson" /></td>
    <td><code>string</code></td>
    <td>Optional. JSON metadata encoded as a string. This field is primarily used by Insights integrations with various telephony systems and must be in one of Insight's supported formats.</td>
</tr>
<tr>
    <td><CopyableCode code="obfuscatedUserId" /></td>
    <td><code>string</code></td>
    <td>Obfuscated user ID which the customer sent to us.</td>
</tr>
<tr>
    <td><CopyableCode code="qualityMetadata" /></td>
    <td><code>object</code></td>
    <td>Conversation metadata related to quality management. (id: GoogleCloudContactcenterinsightsV1ConversationQualityMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="runtimeAnnotations" /></td>
    <td><code>array</code></td>
    <td>Output only. The annotations that were generated during the customer and agent interaction.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone isolated.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone separated.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which the conversation started.</td>
</tr>
<tr>
    <td><CopyableCode code="transcript" /></td>
    <td><code>object</code></td>
    <td>Output only. The conversation transcript. (id: GoogleCloudContactcenterinsightsV1ConversationTranscript)</td>
</tr>
<tr>
    <td><CopyableCode code="ttl" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Input only. The TTL for this resource. If specified, then this TTL will be used to calculate the expire time.</td>
</tr>
<tr>
    <td><CopyableCode code="turnCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of turns in the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time at which the conversation was updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_datasets_conversations_list">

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
    <td>Immutable. The resource name of the conversation. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="agentId" /></td>
    <td><code>string</code></td>
    <td>An opaque, user-specified string representing the human agent who handled the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="callMetadata" /></td>
    <td><code>object</code></td>
    <td>Call-specific metadata. (id: GoogleCloudContactcenterinsightsV1ConversationCallMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="correlationInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Info for correlating across conversations. (id: GoogleCloudContactcenterinsightsV1ConversationCorrelationInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the conversation was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataSource" /></td>
    <td><code>object</code></td>
    <td>The source of the audio and transcription for the conversation. (id: GoogleCloudContactcenterinsightsV1ConversationDataSource)</td>
</tr>
<tr>
    <td><CopyableCode code="dialogflowIntents" /></td>
    <td><code>object</code></td>
    <td>Output only. All the matched Dialogflow intents in the call. The key corresponds to a Dialogflow intent, format: projects/&#123;project&#125;/agent/&#123;agent&#125;/intents/&#123;intent&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="duration" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Output only. The duration of the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which this conversation should expire. After this time, the conversation data and any associated analyses will be deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>A map for the user to specify any custom fields. A maximum of 100 labels per conversation is allowed, with a maximum of 256 characters per entry.</td>
</tr>
<tr>
    <td><CopyableCode code="languageCode" /></td>
    <td><code>string</code></td>
    <td>A user-specified language code for the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="latestAnalysis" /></td>
    <td><code>object</code></td>
    <td>Output only. The conversation's latest analysis, if one exists. (id: GoogleCloudContactcenterinsightsV1Analysis)</td>
</tr>
<tr>
    <td><CopyableCode code="latestSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Latest summary of the conversation. (id: GoogleCloudContactcenterinsightsV1ConversationSummarizationSuggestionData)</td>
</tr>
<tr>
    <td><CopyableCode code="medium" /></td>
    <td><code>string</code></td>
    <td>Immutable. The conversation medium. (MEDIUM_UNSPECIFIED, PHONE_CALL, CHAT)</td>
</tr>
<tr>
    <td><CopyableCode code="metadataJson" /></td>
    <td><code>string</code></td>
    <td>Optional. JSON metadata encoded as a string. This field is primarily used by Insights integrations with various telephony systems and must be in one of Insight's supported formats.</td>
</tr>
<tr>
    <td><CopyableCode code="obfuscatedUserId" /></td>
    <td><code>string</code></td>
    <td>Obfuscated user ID which the customer sent to us.</td>
</tr>
<tr>
    <td><CopyableCode code="qualityMetadata" /></td>
    <td><code>object</code></td>
    <td>Conversation metadata related to quality management. (id: GoogleCloudContactcenterinsightsV1ConversationQualityMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="runtimeAnnotations" /></td>
    <td><code>array</code></td>
    <td>Output only. The annotations that were generated during the customer and agent interaction.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone isolated.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone separated.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which the conversation started.</td>
</tr>
<tr>
    <td><CopyableCode code="transcript" /></td>
    <td><code>object</code></td>
    <td>Output only. The conversation transcript. (id: GoogleCloudContactcenterinsightsV1ConversationTranscript)</td>
</tr>
<tr>
    <td><CopyableCode code="ttl" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Input only. The TTL for this resource. If specified, then this TTL will be used to calculate the expire time.</td>
</tr>
<tr>
    <td><CopyableCode code="turnCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of turns in the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time at which the conversation was updated.</td>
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
    <td>Immutable. The resource name of the conversation. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="agentId" /></td>
    <td><code>string</code></td>
    <td>An opaque, user-specified string representing the human agent who handled the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="callMetadata" /></td>
    <td><code>object</code></td>
    <td>Call-specific metadata. (id: GoogleCloudContactcenterinsightsV1ConversationCallMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="correlationInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Info for correlating across conversations. (id: GoogleCloudContactcenterinsightsV1ConversationCorrelationInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the conversation was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataSource" /></td>
    <td><code>object</code></td>
    <td>The source of the audio and transcription for the conversation. (id: GoogleCloudContactcenterinsightsV1ConversationDataSource)</td>
</tr>
<tr>
    <td><CopyableCode code="dialogflowIntents" /></td>
    <td><code>object</code></td>
    <td>Output only. All the matched Dialogflow intents in the call. The key corresponds to a Dialogflow intent, format: projects/&#123;project&#125;/agent/&#123;agent&#125;/intents/&#123;intent&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="duration" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Output only. The duration of the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which this conversation should expire. After this time, the conversation data and any associated analyses will be deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>A map for the user to specify any custom fields. A maximum of 100 labels per conversation is allowed, with a maximum of 256 characters per entry.</td>
</tr>
<tr>
    <td><CopyableCode code="languageCode" /></td>
    <td><code>string</code></td>
    <td>A user-specified language code for the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="latestAnalysis" /></td>
    <td><code>object</code></td>
    <td>Output only. The conversation's latest analysis, if one exists. (id: GoogleCloudContactcenterinsightsV1Analysis)</td>
</tr>
<tr>
    <td><CopyableCode code="latestSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Latest summary of the conversation. (id: GoogleCloudContactcenterinsightsV1ConversationSummarizationSuggestionData)</td>
</tr>
<tr>
    <td><CopyableCode code="medium" /></td>
    <td><code>string</code></td>
    <td>Immutable. The conversation medium. (MEDIUM_UNSPECIFIED, PHONE_CALL, CHAT)</td>
</tr>
<tr>
    <td><CopyableCode code="metadataJson" /></td>
    <td><code>string</code></td>
    <td>Optional. JSON metadata encoded as a string. This field is primarily used by Insights integrations with various telephony systems and must be in one of Insight's supported formats.</td>
</tr>
<tr>
    <td><CopyableCode code="obfuscatedUserId" /></td>
    <td><code>string</code></td>
    <td>Obfuscated user ID which the customer sent to us.</td>
</tr>
<tr>
    <td><CopyableCode code="qualityMetadata" /></td>
    <td><code>object</code></td>
    <td>Conversation metadata related to quality management. (id: GoogleCloudContactcenterinsightsV1ConversationQualityMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="runtimeAnnotations" /></td>
    <td><code>array</code></td>
    <td>Output only. The annotations that were generated during the customer and agent interaction.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone isolated.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone separated.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which the conversation started.</td>
</tr>
<tr>
    <td><CopyableCode code="transcript" /></td>
    <td><code>object</code></td>
    <td>Output only. The conversation transcript. (id: GoogleCloudContactcenterinsightsV1ConversationTranscript)</td>
</tr>
<tr>
    <td><CopyableCode code="ttl" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Input only. The TTL for this resource. If specified, then this TTL will be used to calculate the expire time.</td>
</tr>
<tr>
    <td><CopyableCode code="turnCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of turns in the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time at which the conversation was updated.</td>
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
    <td><a href="#projects_locations_authorized_view_sets_authorized_views_conversations_get"><CopyableCode code="projects_locations_authorized_view_sets_authorized_views_conversations_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-authorized_view_sets_id"><code>authorized_view_sets_id</code></a>, <a href="#parameter-authorized_views_id"><code>authorized_views_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Gets a conversation.</td>
</tr>
<tr>
    <td><a href="#projects_locations_authorized_view_sets_authorized_views_conversations_list"><CopyableCode code="projects_locations_authorized_view_sets_authorized_views_conversations_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-authorized_view_sets_id"><code>authorized_view_sets_id</code></a>, <a href="#parameter-authorized_views_id"><code>authorized_views_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists conversations.</td>
</tr>
<tr>
    <td><a href="#projects_locations_datasets_conversations_get"><CopyableCode code="projects_locations_datasets_conversations_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Gets a conversation.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Gets a conversation.</td>
</tr>
<tr>
    <td><a href="#projects_locations_datasets_conversations_list"><CopyableCode code="projects_locations_datasets_conversations_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists conversations.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists conversations.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-conversation_id"><code>conversation_id</code></a></td>
    <td>Creates a conversation. Note that this method does not support audio transcription or redaction. Use `conversations.upload` instead.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-conversation_auto_labeling_update_config.allow_auto_labeling_update"><code>conversation_auto_labeling_update_config.allow_auto_labeling_update</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a conversation.</td>
</tr>
<tr>
    <td><a href="#projects_locations_authorized_view_sets_authorized_views_conversations_delete"><CopyableCode code="projects_locations_authorized_view_sets_authorized_views_conversations_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-authorized_view_sets_id"><code>authorized_view_sets_id</code></a>, <a href="#parameter-authorized_views_id"><code>authorized_views_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a></td>
    <td>Deletes a conversation.</td>
</tr>
<tr>
    <td><a href="#projects_locations_datasets_conversations_delete"><CopyableCode code="projects_locations_datasets_conversations_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a></td>
    <td>Deletes a conversation.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a></td>
    <td>Deletes a conversation.</td>
</tr>
<tr>
    <td><a href="#projects_locations_datasets_conversations_bulk_delete"><CopyableCode code="projects_locations_datasets_conversations_bulk_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes multiple conversations in a single request.</td>
</tr>
<tr>
    <td><a href="#bulk_delete"><CopyableCode code="bulk_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes multiple conversations in a single request.</td>
</tr>
<tr>
    <td><a href="#bulk_analyze"><CopyableCode code="bulk_analyze" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Analyzes multiple conversations in a single request.</td>
</tr>
<tr>
    <td><a href="#calculate_stats"><CopyableCode code="calculate_stats" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a></td>
    <td>Gets conversation statistics.</td>
</tr>
<tr>
    <td><a href="#generate_signed_audio"><CopyableCode code="generate_signed_audio" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-conversationsId"><code>conversationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the signed URI for the audio for the given conversation.</td>
</tr>
<tr>
    <td><a href="#ingest"><CopyableCode code="ingest" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Imports conversations and processes them according to the user's configuration.</td>
</tr>
<tr>
    <td><a href="#projects_locations_authorized_view_sets_authorized_views_conversations_calculate_stats"><CopyableCode code="projects_locations_authorized_view_sets_authorized_views_conversations_calculate_stats" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-authorizedViewSetsId"><code>authorizedViewSetsId</code></a>, <a href="#parameter-authorizedViewsId"><code>authorizedViewsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a></td>
    <td>Gets conversation statistics.</td>
</tr>
<tr>
    <td><a href="#projects_locations_authorized_view_sets_authorized_views_conversations_generate_signed_audio"><CopyableCode code="projects_locations_authorized_view_sets_authorized_views_conversations_generate_signed_audio" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-authorizedViewSetsId"><code>authorizedViewSetsId</code></a>, <a href="#parameter-authorizedViewsId"><code>authorizedViewsId</code></a>, <a href="#parameter-conversationsId"><code>conversationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the signed URI for the audio for the given conversation.</td>
</tr>
<tr>
    <td><a href="#projects_locations_datasets_conversations_calculate_stats"><CopyableCode code="projects_locations_datasets_conversations_calculate_stats" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-datasetsId"><code>datasetsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets conversation statistics.</td>
</tr>
<tr>
    <td><a href="#projects_locations_datasets_conversations_generate_signed_audio"><CopyableCode code="projects_locations_datasets_conversations_generate_signed_audio" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-datasetsId"><code>datasetsId</code></a>, <a href="#parameter-conversationsId"><code>conversationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the signed URI for the audio for the given conversation.</td>
</tr>
<tr>
    <td><a href="#projects_locations_datasets_conversations_ingest"><CopyableCode code="projects_locations_datasets_conversations_ingest" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-datasetsId"><code>datasetsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Imports conversations and processes them according to the user's configuration.</td>
</tr>
<tr>
    <td><a href="#projects_locations_datasets_conversations_sample"><CopyableCode code="projects_locations_datasets_conversations_sample" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-datasetsId"><code>datasetsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Samples conversations based on user configuration and handles the sampled conversations for different use cases.</td>
</tr>
<tr>
    <td><a href="#sample"><CopyableCode code="sample" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Samples conversations based on user configuration and handles the sampled conversations for different use cases.</td>
</tr>
<tr>
    <td><a href="#upload"><CopyableCode code="upload" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Create a long-running conversation upload operation. This method differs from `CreateConversation` by allowing audio transcription and optional DLP redaction.</td>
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
<tr id="parameter-authorizedViewSetsId">
    <td><CopyableCode code="authorizedViewSetsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-authorizedViewsId">
    <td><CopyableCode code="authorizedViewsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-authorized_view_sets_id">
    <td><CopyableCode code="authorized_view_sets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: authorizedViewSetsId)</td>
</tr>
<tr id="parameter-authorized_views_id">
    <td><CopyableCode code="authorized_views_id" /></td>
    <td><code>string</code></td>
    <td> (wire: authorizedViewsId)</td>
</tr>
<tr id="parameter-conversationsId">
    <td><CopyableCode code="conversationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-conversations_id">
    <td><CopyableCode code="conversations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: conversationsId)</td>
</tr>
<tr id="parameter-datasetsId">
    <td><CopyableCode code="datasetsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-datasets_id">
    <td><CopyableCode code="datasets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: datasetsId)</td>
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
<tr id="parameter-allow_missing">
    <td><CopyableCode code="allow_missing" /></td>
    <td><code>boolean</code></td>
    <td> (wire: allowMissing)</td>
</tr>
<tr id="parameter-conversation_auto_labeling_update_config.allow_auto_labeling_update">
    <td><CopyableCode code="conversation_auto_labeling_update_config.allow_auto_labeling_update" /></td>
    <td><code>boolean</code></td>
    <td> (wire: conversationAutoLabelingUpdateConfig.allowAutoLabelingUpdate)</td>
</tr>
<tr id="parameter-conversation_id">
    <td><CopyableCode code="conversation_id" /></td>
    <td><code>string</code></td>
    <td> (wire: conversationId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-force">
    <td><CopyableCode code="force" /></td>
    <td><code>boolean</code></td>
    <td></td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-view">
    <td><CopyableCode code="view" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_authorized_view_sets_authorized_views_conversations_get"
    values={[
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_get', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_get' },
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_list', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_list' },
        { label: 'projects_locations_datasets_conversations_get', value: 'projects_locations_datasets_conversations_get' },
        { label: 'get', value: 'get' },
        { label: 'projects_locations_datasets_conversations_list', value: 'projects_locations_datasets_conversations_list' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_get">

Gets a conversation.

```sql
SELECT
name,
agentId,
callMetadata,
correlationInfo,
createTime,
dataSource,
dialogflowIntents,
duration,
expireTime,
labels,
languageCode,
latestAnalysis,
latestSummary,
medium,
metadataJson,
obfuscatedUserId,
qualityMetadata,
runtimeAnnotations,
satisfiesPzi,
satisfiesPzs,
startTime,
transcript,
ttl,
turnCount,
updateTime
FROM google.contactcenterinsights.conversations
WHERE locations_id = '{{ locations_id }}' -- required
AND authorized_view_sets_id = '{{ authorized_view_sets_id }}' -- required
AND authorized_views_id = '{{ authorized_views_id }}' -- required
AND conversations_id = '{{ conversations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_list">

Lists conversations.

```sql
SELECT
name,
agentId,
callMetadata,
correlationInfo,
createTime,
dataSource,
dialogflowIntents,
duration,
expireTime,
labels,
languageCode,
latestAnalysis,
latestSummary,
medium,
metadataJson,
obfuscatedUserId,
qualityMetadata,
runtimeAnnotations,
satisfiesPzi,
satisfiesPzs,
startTime,
transcript,
ttl,
turnCount,
updateTime
FROM google.contactcenterinsights.conversations
WHERE locations_id = '{{ locations_id }}' -- required
AND authorized_view_sets_id = '{{ authorized_view_sets_id }}' -- required
AND authorized_views_id = '{{ authorized_views_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="projects_locations_datasets_conversations_get">

Gets a conversation.

```sql
SELECT
name,
agentId,
callMetadata,
correlationInfo,
createTime,
dataSource,
dialogflowIntents,
duration,
expireTime,
labels,
languageCode,
latestAnalysis,
latestSummary,
medium,
metadataJson,
obfuscatedUserId,
qualityMetadata,
runtimeAnnotations,
satisfiesPzi,
satisfiesPzs,
startTime,
transcript,
ttl,
turnCount,
updateTime
FROM google.contactcenterinsights.conversations
WHERE locations_id = '{{ locations_id }}' -- required
AND datasets_id = '{{ datasets_id }}' -- required
AND conversations_id = '{{ conversations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="get">

Gets a conversation.

```sql
SELECT
name,
agentId,
callMetadata,
correlationInfo,
createTime,
dataSource,
dialogflowIntents,
duration,
expireTime,
labels,
languageCode,
latestAnalysis,
latestSummary,
medium,
metadataJson,
obfuscatedUserId,
qualityMetadata,
runtimeAnnotations,
satisfiesPzi,
satisfiesPzs,
startTime,
transcript,
ttl,
turnCount,
updateTime
FROM google.contactcenterinsights.conversations
WHERE locations_id = '{{ locations_id }}' -- required
AND conversations_id = '{{ conversations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="projects_locations_datasets_conversations_list">

Lists conversations.

```sql
SELECT
name,
agentId,
callMetadata,
correlationInfo,
createTime,
dataSource,
dialogflowIntents,
duration,
expireTime,
labels,
languageCode,
latestAnalysis,
latestSummary,
medium,
metadataJson,
obfuscatedUserId,
qualityMetadata,
runtimeAnnotations,
satisfiesPzi,
satisfiesPzs,
startTime,
transcript,
ttl,
turnCount,
updateTime
FROM google.contactcenterinsights.conversations
WHERE locations_id = '{{ locations_id }}' -- required
AND datasets_id = '{{ datasets_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Lists conversations.

```sql
SELECT
name,
agentId,
callMetadata,
correlationInfo,
createTime,
dataSource,
dialogflowIntents,
duration,
expireTime,
labels,
languageCode,
latestAnalysis,
latestSummary,
medium,
metadataJson,
obfuscatedUserId,
qualityMetadata,
runtimeAnnotations,
satisfiesPzi,
satisfiesPzs,
startTime,
transcript,
ttl,
turnCount,
updateTime
FROM google.contactcenterinsights.conversations
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND view = '{{ view }}'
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

Creates a conversation. Note that this method does not support audio transcription or redaction. Use `conversations.upload` instead.

```sql
INSERT INTO google.contactcenterinsights.conversations (
data__agentId,
data__callMetadata,
data__dataSource,
data__expireTime,
data__labels,
data__languageCode,
data__medium,
data__metadataJson,
data__name,
data__obfuscatedUserId,
data__qualityMetadata,
data__startTime,
data__ttl,
locations_id,
projectsId,
conversation_id
)
SELECT 
'{{ agentId }}',
'{{ callMetadata }}',
'{{ dataSource }}',
'{{ expireTime }}',
'{{ labels }}',
'{{ languageCode }}',
'{{ medium }}',
'{{ metadataJson }}',
'{{ name }}',
'{{ obfuscatedUserId }}',
'{{ qualityMetadata }}',
'{{ startTime }}',
'{{ ttl }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ conversation_id }}'
RETURNING
name,
agentId,
callMetadata,
correlationInfo,
createTime,
dataSource,
dialogflowIntents,
duration,
expireTime,
labels,
languageCode,
latestAnalysis,
latestSummary,
medium,
metadataJson,
obfuscatedUserId,
qualityMetadata,
runtimeAnnotations,
satisfiesPzi,
satisfiesPzs,
startTime,
transcript,
ttl,
turnCount,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: conversations
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the conversations resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the conversations resource.
    - name: agentId
      value: "{{ agentId }}"
      description: |
        An opaque, user-specified string representing the human agent who handled the conversation.
    - name: callMetadata
      description: |
        Call-specific metadata.
      value:
        agentChannel: {{ agentChannel }}
        customerChannel: {{ customerChannel }}
    - name: dataSource
      description: |
        The source of the audio and transcription for the conversation.
      value:
        dialogflowSource:
          audioUri: "{{ audioUri }}"
          dialogflowConversation: "{{ dialogflowConversation }}"
        gcsSource:
          audioUri: "{{ audioUri }}"
          audioUris:
            - "{{ audioUris }}"
          transcriptUri: "{{ transcriptUri }}"
        metadataUri: "{{ metadataUri }}"
        turnLevelAudios:
          - audioDuration: "{{ audioDuration }}"
            audioGcsUri: "{{ audioGcsUri }}"
    - name: expireTime
      value: "{{ expireTime }}"
      description: |
        The time at which this conversation should expire. After this time, the conversation data and any associated analyses will be deleted.
    - name: labels
      value: "{{ labels }}"
      description: |
        A map for the user to specify any custom fields. A maximum of 100 labels per conversation is allowed, with a maximum of 256 characters per entry.
    - name: languageCode
      value: "{{ languageCode }}"
      description: |
        A user-specified language code for the conversation.
    - name: medium
      value: "{{ medium }}"
      description: |
        Immutable. The conversation medium.
      valid_values: ['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT']
    - name: metadataJson
      value: "{{ metadataJson }}"
      description: |
        Optional. JSON metadata encoded as a string. This field is primarily used by Insights integrations with various telephony systems and must be in one of Insight's supported formats.
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. The resource name of the conversation. Format: projects/{project}/locations/{location}/conversations/{conversation}
    - name: obfuscatedUserId
      value: "{{ obfuscatedUserId }}"
      description: |
        Obfuscated user ID which the customer sent to us.
    - name: qualityMetadata
      description: |
        Conversation metadata related to quality management.
      value:
        agentInfo:
          - agentId: "{{ agentId }}"
            agentType: "{{ agentType }}"
            deploymentDisplayName: "{{ deploymentDisplayName }}"
            deploymentId: "{{ deploymentId }}"
            displayName: "{{ displayName }}"
            dispositionCode: "{{ dispositionCode }}"
            entrySubagentDisplayName: "{{ entrySubagentDisplayName }}"
            entrySubagentId: "{{ entrySubagentId }}"
            location: "{{ location }}"
            studyArmId: "{{ studyArmId }}"
            studyId: "{{ studyId }}"
            team: "{{ team }}"
            teams: "{{ teams }}"
            versionDisplayName: "{{ versionDisplayName }}"
            versionId: "{{ versionId }}"
        customerSatisfactionRating: {{ customerSatisfactionRating }}
        feedbackLabels:
          - createTime: "{{ createTime }}"
            label: "{{ label }}"
            labeledResource: "{{ labeledResource }}"
            name: "{{ name }}"
            qaAnswerLabel:
              boolValue: {{ boolValue }}
              key: "{{ key }}"
              naValue: {{ naValue }}
              normalizedScore: {{ normalizedScore }}
              numValue: {{ numValue }}
              potentialScore: {{ potentialScore }}
              score: {{ score }}
              skipValue: {{ skipValue }}
              strValue: "{{ strValue }}"
            satisfiesPzi: {{ satisfiesPzi }}
            satisfiesPzs: {{ satisfiesPzs }}
            updateTime: "{{ updateTime }}"
        menuPath: "{{ menuPath }}"
        waitDuration: "{{ waitDuration }}"
    - name: startTime
      value: "{{ startTime }}"
      description: |
        The time at which the conversation started.
    - name: ttl
      value: "{{ ttl }}"
      description: |
        Input only. The TTL for this resource. If specified, then this TTL will be used to calculate the expire time.
    - name: conversation_id
      value: "{{ conversation_id }}"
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

Updates a conversation.

```sql
UPDATE google.contactcenterinsights.conversations
SET 
data__agentId = '{{ agentId }}',
data__callMetadata = '{{ callMetadata }}',
data__dataSource = '{{ dataSource }}',
data__expireTime = '{{ expireTime }}',
data__labels = '{{ labels }}',
data__languageCode = '{{ languageCode }}',
data__medium = '{{ medium }}',
data__metadataJson = '{{ metadataJson }}',
data__name = '{{ name }}',
data__obfuscatedUserId = '{{ obfuscatedUserId }}',
data__qualityMetadata = '{{ qualityMetadata }}',
data__startTime = '{{ startTime }}',
data__ttl = '{{ ttl }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND allow_missing = {{ allow_missing}}
AND conversation_auto_labeling_update_config.allow_auto_labeling_update = {{ conversation_auto_labeling_update_config.allow_auto_labeling_update}}
AND update_mask = '{{ update_mask}}'
RETURNING
name,
agentId,
callMetadata,
correlationInfo,
createTime,
dataSource,
dialogflowIntents,
duration,
expireTime,
labels,
languageCode,
latestAnalysis,
latestSummary,
medium,
metadataJson,
obfuscatedUserId,
qualityMetadata,
runtimeAnnotations,
satisfiesPzi,
satisfiesPzs,
startTime,
transcript,
ttl,
turnCount,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_authorized_view_sets_authorized_views_conversations_delete"
    values={[
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_delete', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_delete' },
        { label: 'projects_locations_datasets_conversations_delete', value: 'projects_locations_datasets_conversations_delete' },
        { label: 'delete', value: 'delete' },
        { label: 'projects_locations_datasets_conversations_bulk_delete', value: 'projects_locations_datasets_conversations_bulk_delete' },
        { label: 'bulk_delete', value: 'bulk_delete' }
    ]}
>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_delete">

Deletes a conversation.

```sql
DELETE FROM google.contactcenterinsights.conversations
WHERE locations_id = '{{ locations_id }}' --required
AND authorized_view_sets_id = '{{ authorized_view_sets_id }}' --required
AND authorized_views_id = '{{ authorized_views_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
;
```
</TabItem>
<TabItem value="projects_locations_datasets_conversations_delete">

Deletes a conversation.

```sql
DELETE FROM google.contactcenterinsights.conversations
WHERE locations_id = '{{ locations_id }}' --required
AND datasets_id = '{{ datasets_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
;
```
</TabItem>
<TabItem value="delete">

Deletes a conversation.

```sql
DELETE FROM google.contactcenterinsights.conversations
WHERE locations_id = '{{ locations_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
;
```
</TabItem>
<TabItem value="projects_locations_datasets_conversations_bulk_delete">

Deletes multiple conversations in a single request.

```sql
DELETE FROM google.contactcenterinsights.conversations
WHERE locations_id = '{{ locations_id }}' --required
AND datasets_id = '{{ datasets_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="bulk_delete">

Deletes multiple conversations in a single request.

```sql
DELETE FROM google.contactcenterinsights.conversations
WHERE locations_id = '{{ locations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="bulk_analyze"
    values={[
        { label: 'bulk_analyze', value: 'bulk_analyze' },
        { label: 'calculate_stats', value: 'calculate_stats' },
        { label: 'generate_signed_audio', value: 'generate_signed_audio' },
        { label: 'ingest', value: 'ingest' },
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_calculate_stats', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_calculate_stats' },
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_generate_signed_audio', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_generate_signed_audio' },
        { label: 'projects_locations_datasets_conversations_calculate_stats', value: 'projects_locations_datasets_conversations_calculate_stats' },
        { label: 'projects_locations_datasets_conversations_generate_signed_audio', value: 'projects_locations_datasets_conversations_generate_signed_audio' },
        { label: 'projects_locations_datasets_conversations_ingest', value: 'projects_locations_datasets_conversations_ingest' },
        { label: 'projects_locations_datasets_conversations_sample', value: 'projects_locations_datasets_conversations_sample' },
        { label: 'sample', value: 'sample' },
        { label: 'upload', value: 'upload' }
    ]}
>
<TabItem value="bulk_analyze">

Analyzes multiple conversations in a single request.

```sql
EXEC google.contactcenterinsights.conversations.bulk_analyze 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"analysisPercentage": {{ analysisPercentage }}, 
"annotatorSelector": "{{ annotatorSelector }}", 
"filter": "{{ filter }}", 
"parent": "{{ parent }}", 
"relabel": {{ relabel }}
}'
;
```
</TabItem>
<TabItem value="calculate_stats">

Gets conversation statistics.

```sql
EXEC google.contactcenterinsights.conversations.calculate_stats 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@filter='{{ filter }}'
;
```
</TabItem>
<TabItem value="generate_signed_audio">

Gets the signed URI for the audio for the given conversation.

```sql
EXEC google.contactcenterinsights.conversations.generate_signed_audio 
@locationsId='{{ locationsId }}' --required, 
@conversationsId='{{ conversationsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="ingest">

Imports conversations and processes them according to the user's configuration.

```sql
EXEC google.contactcenterinsights.conversations.ingest 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"conversationConfig": "{{ conversationConfig }}", 
"gcsSource": "{{ gcsSource }}", 
"parent": "{{ parent }}", 
"redactionConfig": "{{ redactionConfig }}", 
"sampleSize": {{ sampleSize }}, 
"speechConfig": "{{ speechConfig }}", 
"transcriptObjectConfig": "{{ transcriptObjectConfig }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_calculate_stats">

Gets conversation statistics.

```sql
EXEC google.contactcenterinsights.conversations.projects_locations_authorized_view_sets_authorized_views_conversations_calculate_stats 
@locationsId='{{ locationsId }}' --required, 
@authorizedViewSetsId='{{ authorizedViewSetsId }}' --required, 
@authorizedViewsId='{{ authorizedViewsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@filter='{{ filter }}'
;
```
</TabItem>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_generate_signed_audio">

Gets the signed URI for the audio for the given conversation.

```sql
EXEC google.contactcenterinsights.conversations.projects_locations_authorized_view_sets_authorized_views_conversations_generate_signed_audio 
@locationsId='{{ locationsId }}' --required, 
@authorizedViewSetsId='{{ authorizedViewSetsId }}' --required, 
@authorizedViewsId='{{ authorizedViewsId }}' --required, 
@conversationsId='{{ conversationsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_datasets_conversations_calculate_stats">

Gets conversation statistics.

```sql
EXEC google.contactcenterinsights.conversations.projects_locations_datasets_conversations_calculate_stats 
@locationsId='{{ locationsId }}' --required, 
@datasetsId='{{ datasetsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"filter": "{{ filter }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_datasets_conversations_generate_signed_audio">

Gets the signed URI for the audio for the given conversation.

```sql
EXEC google.contactcenterinsights.conversations.projects_locations_datasets_conversations_generate_signed_audio 
@locationsId='{{ locationsId }}' --required, 
@datasetsId='{{ datasetsId }}' --required, 
@conversationsId='{{ conversationsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_datasets_conversations_ingest">

Imports conversations and processes them according to the user's configuration.

```sql
EXEC google.contactcenterinsights.conversations.projects_locations_datasets_conversations_ingest 
@locationsId='{{ locationsId }}' --required, 
@datasetsId='{{ datasetsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"conversationConfig": "{{ conversationConfig }}", 
"gcsSource": "{{ gcsSource }}", 
"parent": "{{ parent }}", 
"redactionConfig": "{{ redactionConfig }}", 
"sampleSize": {{ sampleSize }}, 
"speechConfig": "{{ speechConfig }}", 
"transcriptObjectConfig": "{{ transcriptObjectConfig }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_datasets_conversations_sample">

Samples conversations based on user configuration and handles the sampled conversations for different use cases.

```sql
EXEC google.contactcenterinsights.conversations.projects_locations_datasets_conversations_sample 
@locationsId='{{ locationsId }}' --required, 
@datasetsId='{{ datasetsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"destinationDataset": "{{ destinationDataset }}", 
"parent": "{{ parent }}", 
"sampleRule": "{{ sampleRule }}"
}'
;
```
</TabItem>
<TabItem value="sample">

Samples conversations based on user configuration and handles the sampled conversations for different use cases.

```sql
EXEC google.contactcenterinsights.conversations.sample 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"destinationDataset": "{{ destinationDataset }}", 
"parent": "{{ parent }}", 
"sampleRule": "{{ sampleRule }}"
}'
;
```
</TabItem>
<TabItem value="upload">

Create a long-running conversation upload operation. This method differs from `CreateConversation` by allowing audio transcription and optional DLP redaction.

```sql
EXEC google.contactcenterinsights.conversations.upload 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"conversation": "{{ conversation }}", 
"conversationId": "{{ conversationId }}", 
"parent": "{{ parent }}", 
"redactionConfig": "{{ redactionConfig }}", 
"speechConfig": "{{ speechConfig }}"
}'
;
```
</TabItem>
</Tabs>
